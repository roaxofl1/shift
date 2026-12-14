# SHIFT — React CRA Landing Page

## 이번 버전에서 추가된 것
- 기존 SHIFT 세계관/스토리/맵/캐릭터 디자인 유지
- HERO 바로 아래에 `THE GAME` 섹션 추가
- 5v5 Competitive FPS라는 게임 자체의 정체성과 플레이 구조를 명확하게 소개
- `AIM / MOVE / READ / SHIFT` 핵심 플레이 메시지 추가
- 캐릭터 5명 → 7명으로 확장
- 7명 중 5명을 선택하는 팀 구성 구조
- 기존 5명의 어두운/전술적 캐릭터에 밝은 성격의 LUMEN과 방어형 VANGUARD 추가
- 캐릭터별 역할/능력/무기/플레이 스타일/세계관 유지
- 베타 CTA + 이름/이메일/전화번호 + 개인정보 동의
- Google Apps Script Web App → Google Sheets 연동 구조
- GitHub Pages 배포 준비
- 모든 이미지 영역은 PNG 파일 교체 방식

## 이미지 교체
`public/assets` 안의 같은 이름의 PNG를 덮어쓰면 됩니다.

권장:
- hero.png / gameplay.png / story-*.png / map-*.png: 16:9
- character-*.png: 세로형 PNG, 캐릭터 누끼 이미지 권장

## Google Sheets
`.env` 파일에:
`REACT_APP_GOOGLE_SCRIPT_URL=배포된 Google Apps Script /exec URL`
을 입력합니다.

## GitHub Pages
`homepage`는 요청한 값 그대로 `https://github.com/roaxofl1/project`로 넣었습니다.
실제 GitHub Pages 서비스 주소는 저장소 설정에 따라 `https://roaxofl1.github.io/project/` 형태가 됩니다.

실행:
npm install
npm start

배포:
npm run deploy


## Google Sheets 개인정보 수집 연동 — 실제 연결 완료 구조

이번 버전은 Google Apps Script를 실제로 POST할 수 있도록 수정되어 있습니다.

1. `google-apps-script/Code.gs`를 Google Sheets의 Apps Script에 붙여넣습니다.
2. 웹 앱으로 배포하고 `/exec` URL을 복사합니다.
3. 프로젝트 루트 `.env`의 `REACT_APP_SCRIPT_URL`에 붙여넣습니다.
4. `npm start`를 다시 실행합니다.
5. 베타 신청 시 Google Sheets의 `Beta Applicants` 시트에 데이터가 추가됩니다.

React는 `URLSearchParams` 방식으로 다음 데이터를 전송합니다:
- name
- email
- phone
- source
- submittedAt

주의: 실제 Google Sheets 주소는 사용자가 직접 입력해야 합니다. 현재 ZIP에는 예시 placeholder만 들어 있습니다.
