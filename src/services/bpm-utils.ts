export const BPM_MIN = 120;
export const BPM_MAX = 200;
export const BPM_TOLERANCE = 3;

export function clampBpm(bpm: number): number {
  return Math.max(BPM_MIN, Math.min(BPM_MAX, bpm));
}

export function buildBpmParams(targetBpm: number): URLSearchParams {
  return new URLSearchParams({
    limit: '20',
    seed_genres: 'pop,hip-hop,electronic',
    target_tempo: String(targetBpm),
    min_tempo: String(targetBpm - BPM_TOLERANCE),
    max_tempo: String(targetBpm + BPM_TOLERANCE),
    min_energy: '0.6',
  });
}

export function bpmToRunningPace(bpm: number): string {
  // SPM ≈ BPM, 보통 러닝 케이던스 기준으로 페이스 추정
  if (bpm < 140) return '여유로운 조깅';
  if (bpm < 160) return '일반 러닝';
  if (bpm < 175) return '빠른 러닝';
  return '스프린트';
}