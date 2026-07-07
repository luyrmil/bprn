@AGENTS.md

# bprn

러닝 케이던스(SPM)와 음악 BPM을 연결하는 러닝 앱

---

## Tech Stack

- **Framework**: React Native (Expo v54)
- **Language**: TypeScript
- **Music API**: Spotify Web API — Audio Features의 `tempo` 필드로 BPM 필터링
- **State**: Zustand
- **Sensor**: expo-sensors (가속도계 기반 실시간 SPM 감지)
- **Location**: expo-location (GPS 러닝 기록)
- **Style**: NativeWind (Tailwind CSS for React Native)

---

## Dev Commands

```bash
npx expo start          # 개발 서버
npx expo run:ios        # iOS 시뮬레이터
npx expo run:android    # Android 에뮬레이터
npx tsc --noEmit        # 타입 체크
npx eslint .            # 린트
npx jest                # 전체 테스트
npx jest <파일명>        # 단일 테스트
```

---

## Architecture

### BPM 매칭 흐름

```
사용자 SPM 입력
  → Spotify Recommendations API (target_tempo ±3 BPM)
  → BPM 데이터 자체 DB 캐싱 (API 호출 최소화)
  → Spotify Web Playback SDK 재생
  → (Phase 2) 가속도계 실시간 SPM 감지 → BPM 자동 재조정
```

### Spotify 핵심 API

- `GET /audio-features/{id}` — 트랙의 tempo(BPM) 조회
- `GET /recommendations?target_tempo={bpm}&min_tempo={bpm-3}&max_tempo={bpm+3}` — BPM 기반 추천
- Spotify Web Playback SDK — 재생 제어 (Premium 계정 필요)

### Zustand 스토어 구조

- `targetBPM` — 사용자가 설정한 목표 BPM
- `currentSPM` — 가속도계로 감지된 실시간 케이던스
- `session` — 현재 러닝 세션 (시작 시각, 경과 시간, 평균 SPM, GPS 경로)
- `queue` — 재생 대기 트랙 목록

### 환경 변수 (.env)

```
SPOTIFY_CLIENT_ID=
SPOTIFY_CLIENT_SECRET=
SPOTIFY_REDIRECT_URI=
```

---

## UI 원칙

- 글씨 크게: BPM·곡명은 달리면서도 읽힐 수 있어야 함
- 탭 한 번으로 BPM ±5 즉시 조정
- 다크 테마 기본 (야외 가시성 + OLED 배터리)

---

# Project Rules

## Language

- 모든 응답은 한국어로 작성한다.
- 코드 주석은 한국어로 작성한다.
- Commit Message는 영어를 사용한다.

---

## Naming Convention

- 변수명은 camelCase를 사용한다.
- 함수명은 camelCase를 사용한다.
- 클래스명은 PascalCase를 사용한다.
- 파일명은 가능하면 kebab-case를 사용한다.
- 데이터베이스 컬럼은 snake_case를 사용한다.

예시

```text
userId
targetBpm
createPlaylist()

UserService

spotify-client.ts

created_at
```

---

## Conversation Rules

- 이전 대화 내용을 기억하거나 가정하지 않는다.
- 항상 현재 프로젝트 파일(CLAUDE.md, DESIGN.md, TODO.md)을 기준으로 판단한다.
- 불명확한 사항은 추측하지 말고 질문한다.
- 구현되지 않은 기능은 구현된 것처럼 설명하지 않는다.

---

## Coding Style

- 가독성을 우선한다.
- 과도한 추상화는 피한다.
- BPRN에서는 단순한 구현을 우선한다.
- 필요한 경우에만 디자인 패턴을 적용한다.

---

## Development Principles

1. bprn First
2. Keep It Simple
3. Readability Over Cleverness
4. Technical Validation Before Optimization
5. Don't Repeat Yourself (DRY)

---

## Project Summary

**bprn**은 러닝 케이던스(SPM)와 음악 BPM을 연결하여 사용자가 목표 페이스를 자연스럽게 유지할 수 있도록 돕는 모바일 러닝 애플리케이션이다.

사용자는 Spotify 계정으로 로그인한 후 목표 케이던스(예: 160 SPM)를 설정하면, 해당 BPM 범위의 음악을 기반으로 플레이리스트를 생성하고 러닝 중 자동으로 재생할 수 있다. 앱은 GPS를 이용해 거리, 시간, 평균 페이스 등의 러닝 기록을 측정하고 저장한다.

bprn에서는 **Spotify만 지원**하며, BPM 데이터는 Spotify Audio Features API를 통해 조회한 후 자체 데이터베이스에 캐싱(Cache)하여 API 호출을 최소화한다.

프로젝트의 최우선 목표는 **BPM 기반 음악이 러닝 페이스 유지에 실제로 도움이 되는지 검증하는 것**이다. 소셜 기능, AI 추천, Apple Music 지원 등은 bprn 검증 이후 단계적으로 추가한다.

---

### Included

- Spotify OAuth 로그인
- 목표 케이던스(SPM) 설정
- BPM 기반 플레이리스트 생성
- Spotify 음악 재생
- GPS 기반 러닝 기록 측정
- 러닝 기록 저장
- BPM 데이터 캐싱