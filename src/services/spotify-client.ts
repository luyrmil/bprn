import { useAuthStore } from '../stores/auth-store';

const BASE_URL = 'https://api.spotify.com/v1';

export const CLIENT_ID = process.env.EXPO_PUBLIC_SPOTIFY_CLIENT_ID ?? '';

export const SCOPES = [
  'streaming',
  'user-read-email',
  'user-read-private',
  'user-read-playback-state',
  'user-modify-playback-state',
];

export const DISCOVERY = {
  authorizationEndpoint: 'https://accounts.spotify.com/authorize',
  tokenEndpoint: 'https://accounts.spotify.com/api/token',
};

async function spotifyFetch<T>(path: string): Promise<T> {
  const { accessToken, clearTokens } = useAuthStore.getState();
  const res = await fetch(`${BASE_URL}${path}`, {
    headers: { Authorization: `Bearer ${accessToken}` },
  });
  if (res.status === 401) {
    await clearTokens();
    throw new Error('토큰 만료 — 재로그인 필요');
  }
  if (!res.ok) throw new Error(`Spotify API 오류: ${res.status}`);
  return res.json() as Promise<T>;
}

export interface SpotifyTrack {
  id: string;
  name: string;
  artists: { name: string }[];
  album: { name: string; images: { url: string }[] };
  duration_ms: number;
  uri: string;
}

export async function getTracksByBpm(targetBpm: number): Promise<SpotifyTrack[]> {
  const { buildBpmParams } = await import('./bpm-utils');
  const params = buildBpmParams(targetBpm);
  const data = await spotifyFetch<{ tracks: SpotifyTrack[] }>(
    `/recommendations?${params.toString()}`
  );
  return data.tracks;
}