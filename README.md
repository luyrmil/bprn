###READ ME
---
##Project summary
bprn은 러닝 케이던스(SPM)와 음악 BPM을 연결하여 사용자가 목표 페이스를 자연스럽게 유지할 수 있도록 돕는 모바일 러닝 애플리케이션이다.

사용자는 Spotify 계정으로 로그인한 후 목표 케이던스(예: 160 SPM)를 설정하면, 해당 BPM 범위의 음악을 기반으로 플레이리스트를 생성하고 러닝 중 자동으로 재생할 수 있다. 앱은 GPS를 이용해 거리, 시간, 평균 페이스 등의 러닝 기록을 측정하고 저장한다.

bprn에서는 Spotify만 지원하며, BPM 데이터는 Spotify Audio Features API를 통해 조회한 후 자체 데이터베이스에 캐싱(Cache)하여 API 호출을 최소화한다.

프로젝트의 최우선 목표는 BPM 기반 음악이 러닝 페이스 유지에 실제로 도움이 되는지 검증하는 것이다. 소셜 기능, AI 추천, Apple Music 지원 등은 bprn 검증 이후 단계적으로 추가한다.
---

## Included
Spotify OAuth 로그인
목표 케이던스(SPM) 설정
BPM 기반 플레이리스트 생성
Spotify 음악 재생
GPS 기반 러닝 기록 측정
러닝 기록 저장
BPM 데이터 캐싱
---
