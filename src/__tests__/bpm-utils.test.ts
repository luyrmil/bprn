import {
  clampBpm,
  buildBpmParams,
  bpmToRunningPace,
  BPM_MIN,
  BPM_MAX,
  BPM_TOLERANCE,
} from '../services/bpm-utils';

describe('clampBpm', () => {
  it('범위 내 BPM은 그대로 반환', () => {
    expect(clampBpm(160)).toBe(160);
  });

  it('최솟값(120) 미만이면 120으로 클램프', () => {
    expect(clampBpm(100)).toBe(BPM_MIN);
  });

  it('최댓값(200) 초과이면 200으로 클램프', () => {
    expect(clampBpm(220)).toBe(BPM_MAX);
  });

  it('경계값 그대로 반환', () => {
    expect(clampBpm(120)).toBe(120);
    expect(clampBpm(200)).toBe(200);
  });
});

describe('buildBpmParams', () => {
  it('target_tempo가 올바르게 설정됨', () => {
    const params = buildBpmParams(160);
    expect(params.get('target_tempo')).toBe('160');
  });

  it(`min/max_tempo가 target ±${BPM_TOLERANCE}으로 설정됨`, () => {
    const params = buildBpmParams(160);
    expect(params.get('min_tempo')).toBe(String(160 - BPM_TOLERANCE));
    expect(params.get('max_tempo')).toBe(String(160 + BPM_TOLERANCE));
  });

  it('limit이 20으로 설정됨', () => {
    const params = buildBpmParams(160);
    expect(params.get('limit')).toBe('20');
  });

  it('min_energy가 0.6으로 설정됨', () => {
    const params = buildBpmParams(160);
    expect(params.get('min_energy')).toBe('0.6');
  });
});

describe('bpmToRunningPace', () => {
  it('120 BPM → 여유로운 조깅', () => {
    expect(bpmToRunningPace(120)).toBe('여유로운 조깅');
  });

  it('150 BPM → 일반 러닝', () => {
    expect(bpmToRunningPace(150)).toBe('일반 러닝');
  });

  it('165 BPM → 빠른 러닝', () => {
    expect(bpmToRunningPace(165)).toBe('빠른 러닝');
  });

  it('180 BPM → 스프린트', () => {
    expect(bpmToRunningPace(180)).toBe('스프린트');
  });
});