import type { ContentItem } from './content';

export type WordPressSongRecord = {
  content_id: string;
  wordpress_id?: number;
  title?: string;
  slug?: string;
  url?: string;
  excerpt?: string;
  lyrics?: string;
  audio_url?: string | null;
  duration_seconds?: number | null;
  image_url?: string | null;
  themes?: string[];
  age_groups?: string[];
  language_reviewed?: boolean;
  modified_at?: string;
};

export type WordPressSongCatalog = {
  api_version: number;
  generated_at?: string;
  count: number;
  songs: WordPressSongRecord[];
};

const WORDPRESS_CATALOG_URL = 'https://nianikids.com/wp-json/niani/v1/catalog';

export async function fetchWordPressSongCatalog(): Promise<WordPressSongCatalog> {
  const response = await fetch(WORDPRESS_CATALOG_URL, {
    headers: { Accept: 'application/json' },
  });
  if (!response.ok) throw new Error(`Catalogue WordPress indisponible (HTTP ${response.status}).`);

  const payload = await response.json() as Partial<WordPressSongCatalog>;
  if (payload.api_version !== 1 || !Array.isArray(payload.songs)) {
    throw new Error('Format du catalogue WordPress non reconnu.');
  }

  const songs = payload.songs.filter((song): song is WordPressSongRecord =>
    Boolean(song && typeof song.content_id === 'string' && song.content_id.trim() && typeof song.title === 'string'),
  );
  return {
    api_version: 1,
    generated_at: payload.generated_at,
    count: songs.length,
    songs,
  };
}

export function isWordPressSongPlayable(song: WordPressSongRecord): boolean {
  return Boolean(song.audio_url && song.language_reviewed);
}
