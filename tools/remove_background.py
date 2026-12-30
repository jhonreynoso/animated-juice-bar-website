"""Remove the white background of your photos and get them ready for the page.

Usage:     python3 tools/remove_background.py PHOTOS_FOLDER src/assets/images
Requires:  pip install pillow numpy scipy

For each photo (orange.jpg) it creates:
  orange.webp           1000 px, for the cover
  orange-mini.webp      280 px, for thumbnails
  orange-blurred.webp   360 px, out of focus, to give depth
  orange-backdrop.webp  640x400, enlarged and blurred, for the background

If it eats a light edge of the product, lower --min-color (16, for example).
If some shadow is left around it, raise it (48, for example).
"""

import argparse
from pathlib import Path

import numpy as np
from PIL import Image, ImageFilter, ImageOps
from scipy import ndimage

PHOTO_EXTENSIONS = {".jpg", ".jpeg", ".png", ".webp"}
FULL_SIZE = (1000, 1000)
MINI_SIZE = (280, 280)
BLURRED_SIZE = (360, 360)
BLURRED_MARGIN = 30
BACKDROP_SIZE = (640, 400)
# Part of the product used for the backdrop: left, top, right and bottom, from 0 to 1.
BACKDROP_CROP = (0.22, 0.325, 0.78, 0.675)
# Empty border while closing holes, so a product near the edge is not deformed.
MASK_PADDING = 20
# Space left around the product, relative to its size.
CROP_MARGIN = 1.02


def find_product(photo: Image.Image, min_color: int, max_darkness: int) -> np.ndarray:
    """Mask of the biggest shape that has color or is dark. The rest is white background."""
    pixels = np.asarray(photo).astype(np.int16)
    brightest, darkest = pixels.max(axis=2), pixels.min(axis=2)
    mask = ((brightest - darkest) > min_color) | (brightest < max_darkness)

    inner = slice(MASK_PADDING, -MASK_PADDING)
    padded = np.pad(mask, MASK_PADDING)
    mask = ndimage.binary_closing(padded, iterations=8)[inner, inner]
    mask = ndimage.binary_opening(ndimage.binary_fill_holes(mask), iterations=4)

    shapes, count = ndimage.label(mask)
    if not count:
        raise ValueError("no product found: check that the background is white")
    areas = ndimage.sum(mask, shapes, range(1, count + 1))
    return shapes == 1 + np.argmax(areas)


def cut_out(photo: Image.Image, min_color: int, max_darkness: int) -> Image.Image:
    """Square crop around the product, with a transparent background and a soft edge."""
    mask = find_product(photo, min_color, max_darkness)
    shrunk = ndimage.binary_erosion(mask, iterations=4).astype(np.float32)
    alpha = (ndimage.gaussian_filter(shrunk, 2) * 255).astype(np.uint8)
    cutout = Image.fromarray(np.dstack([np.asarray(photo), alpha]))

    rows, columns = np.nonzero(mask)
    center_x = (columns.min() + columns.max()) / 2
    center_y = (rows.min() + rows.max()) / 2
    half_side = max(np.ptp(columns), np.ptp(rows)) / 2 * CROP_MARGIN
    box = (center_x - half_side, center_y - half_side, center_x + half_side, center_y + half_side)
    return cutout.crop(tuple(int(value) for value in box))


def blur(cutout: Image.Image, radius: int = 8) -> Image.Image:
    """Out-of-focus copy. Colors are weighted by opacity, so the edge does not turn dark."""
    canvas = Image.new("RGBA", BLURRED_SIZE)
    inner_size = tuple(side - 2 * BLURRED_MARGIN for side in BLURRED_SIZE)
    canvas.paste(cutout.resize(inner_size, Image.Resampling.LANCZOS), (BLURRED_MARGIN,) * 2)

    pixels = np.asarray(canvas).astype(np.float32)
    colors, alpha = pixels[..., :3], pixels[..., 3:]
    weighted = np.dstack([colors * alpha / 255, alpha])
    blurred = ndimage.gaussian_filter(weighted, (radius, radius, 0))
    blurred_alpha = blurred[..., 3:]
    blurred_colors = blurred[..., :3] / np.maximum(blurred_alpha / 255, 1e-3)
    return Image.fromarray(
        np.dstack([blurred_colors.clip(0, 255), blurred_alpha]).astype(np.uint8)
    )


def make_backdrop(cutout: Image.Image) -> Image.Image:
    """Enlarged and blurred center of the product."""
    box = tuple(int(cutout.width * fraction) for fraction in BACKDROP_CROP)
    close_up = cutout.crop(box).convert("RGB").resize(BACKDROP_SIZE)
    return close_up.filter(ImageFilter.GaussianBlur(10))


def save_versions(cutout: Image.Image, folder: Path, name: str) -> None:
    lanczos = Image.Resampling.LANCZOS
    cutout.resize(FULL_SIZE, lanczos).save(folder / f"{name}.webp", quality=86, method=6)
    cutout.resize(MINI_SIZE, lanczos).save(folder / f"{name}-mini.webp", quality=84)
    blur(cutout).save(folder / f"{name}-blurred.webp", quality=78)
    make_backdrop(cutout).save(folder / f"{name}-backdrop.webp", quality=70)


def parse_arguments() -> argparse.Namespace:
    parser = argparse.ArgumentParser(description="Remove the white background of your photos.")
    parser.add_argument("photos", type=Path, help="folder with the original photos")
    parser.add_argument("output", type=Path, help="folder for the results")
    parser.add_argument(
        "--min-color",
        type=int,
        default=38,
        help="how much color separates the product from the background",
    )
    parser.add_argument(
        "--max-darkness",
        type=int,
        default=135,
        help="anything darker than this (0 to 255) is always product",
    )
    arguments = parser.parse_args()
    if not arguments.photos.is_dir():
        parser.error(f"{arguments.photos} is not a folder")
    return arguments


def main() -> None:
    arguments = parse_arguments()
    photos = sorted(
        path for path in arguments.photos.iterdir() if path.suffix.lower() in PHOTO_EXTENSIONS
    )
    if not photos:
        raise SystemExit(f"No photos in {arguments.photos}")
    arguments.output.mkdir(parents=True, exist_ok=True)

    for path in photos:
        photo = ImageOps.exif_transpose(Image.open(path)).convert("RGB")
        try:
            cutout = cut_out(photo, arguments.min_color, arguments.max_darkness)
        except ValueError as error:
            print(f"{path.name}: {error}")
            continue
        save_versions(cutout, arguments.output, path.stem)
        print(f"{path.name}: done")


if __name__ == "__main__":
    main()
