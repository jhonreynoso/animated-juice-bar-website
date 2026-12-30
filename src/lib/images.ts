import type { ImageMetadata } from 'astro';
import type { Flavor } from '../data/flavors';

const files = import.meta.glob<ImageMetadata>('../assets/images/*.webp', {
  eager: true,
  import: 'default',
});

/** Finds a photo of `src/assets/images` by file name, without the extension. */
export function getPhoto(name: string): ImageMetadata {
  const photo = files[`../assets/images/${name}.webp`];
  // Rendered at build time, so a wrong name stops the build instead of shipping a broken image.
  if (!photo) throw new Error(`Missing photo: src/assets/images/${name}.webp`);
  return photo;
}

export type FlavorPhotoKind = 'full' | 'mini' | 'blurred' | 'backdrop';

export function getFlavorPhoto(flavor: Flavor, kind: FlavorPhotoKind = 'full'): ImageMetadata {
  return getPhoto(kind === 'full' ? flavor.image : `${flavor.image}-${kind}`);
}

export function flavorPhotoAlt(flavor: Flavor): string {
  return `Rodaja de ${flavor.name} vista desde arriba`;
}
