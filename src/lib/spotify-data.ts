import { SpotifyDisplayData } from './spotify-types';

/**
 * Load Spotify data from the JSON file
 * Medium confidence — Heuristic, aligned with project pattern
 */
export async function getSpotifyData(): Promise<SpotifyDisplayData | null> {
  try {
    // Import the JSON data
    const spotifyData = await import('@/data/spotify-data.json');
    return spotifyData.default as SpotifyDisplayData;
  } catch (error) {
    console.error('Failed to load Spotify data:', error);
    return null;
  }
}
