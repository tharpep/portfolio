import { generateCollectionMetadata } from './ai-metadata';
import { getCollectionPhotos, getDiscoveredCollections, pickCover, type CloudinaryPhoto } from './cloudinary';

export interface Collection {
  slug: string;
  folder: string; // actual Cloudinary folder name (may differ from slug if it contains spaces)
  title: string;
  year: string;
  description: string;
  location?: string;
  camera?: string;
  cover?: string;
}

// Manual overrides — only specify what you want to change.
// Everything else is auto-generated from the folder name via Haiku.
// To add a new collection: just upload to Cloudinary. No entry needed here.
export const collectionOverrides: Record<string, Partial<Collection>> = {
  'nyc-2025': {
    location: 'Manhattan, Brooklyn',
    camera: 'Sony A7C',
  },
  japan: { cover: 'DSC07064-Enhanced-SR_bjfai0' },
  denver: { cover: 'DSC05410-Enhanced-SR_vnpybn' },
  grenada: { cover: 'DSC_0968-2_mrkhsf' },
  'new-york-city': { cover: 'DSC02138-2_oym5mj' },
  toronto: { cover: 'IMG_2110_o1sfbh' },
  wildlife: { cover: 'IMG_2103_nn6ygf' },
};

const openingPhoto = { slug: 'japan', id: 'DSC07532_dlcjhn' };

function extractYear(slug: string): string {
  const match = slug.match(/\d{4}/);
  return match ? match[0] : '';
}

export async function getAllCollections(): Promise<Collection[]> {
  const discovered = await getDiscoveredCollections();

  const collections = await Promise.all(
    discovered.map(async ({ slug, folder }) => {
      const ai = await generateCollectionMetadata(folder);
      const override = collectionOverrides[slug] ?? {};
      return {
        slug,
        folder,
        year: extractYear(slug) || extractYear(folder),
        ...ai,
        ...override,
      } as Collection;
    })
  );

  // Sort newest first
  collections.sort(
    (a, b) => b.year.localeCompare(a.year) || a.title.localeCompare(b.title)
  );

  return collections;
}

export async function getCollection(slug: string): Promise<Collection | null> {
  if (slug === 'featured') return null;
  const discovered = await getDiscoveredCollections();
  const match = discovered.find((d) => d.slug === slug);
  if (!match) return null;
  const { folder } = match;
  const ai = await generateCollectionMetadata(folder);
  const override = collectionOverrides[slug] ?? {};
  return {
    slug,
    folder,
    year: extractYear(slug) || extractYear(folder),
    ...ai,
    ...override,
  } as Collection;
}

export async function getOpeningPhoto(): Promise<CloudinaryPhoto | undefined> {
  const collections = await getAllCollections();
  const folder = collections.find((c) => c.slug === openingPhoto.slug)?.folder;
  const chosen = folder && (await getCollectionPhotos(folder)).find((photo) => photo.id === openingPhoto.id);
  if (chosen) return chosen;

  const featured = (await getCollectionPhotos('featured')).find((photo) => photo.aspectRatio > 1.3);
  if (featured) return featured;

  for (const collection of collections) {
    const cover = pickCover(await getCollectionPhotos(collection.folder), collection.cover);
    if (cover) return cover;
  }
}
