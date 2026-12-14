# SHIFT 랜딩페이지 리뉴얼 · 1차 구현

기준: 사용자가 보내준 `SHIFT_react_cra_google_sheets_complete(1).zip`을 바탕으로 수정. 기존 JSX/CSS 구조를 활용했으며, 베타 신청 폼의 필드 검사·Google Apps Script POST 코드·신청 완료 모달은 유지했습니다.

## 이번에 실제로 반영한 내용

1. HERO — 기존 이미지로 우선 연결한 3장 자동 페이드 슬라이드(4초 간격), 수동 선택 버튼. 최종 FPS 1인칭 이미지 3장으로 추후 교체 예정
2. HOW TO PLAY — PREPARE / ENGAGE / SECURE 3단계 클릭 시 이미지와 설명 동시 전환
3. ARSENAL & ECONOMY — 무기·방어 장비·스킬 3항목 선택 시 상세 카드 전환 (구매·재화 차감 구현이 아닌 게임 시스템 콘셉트 UI)
4. AGENTS — 기존 7명 캐릭터 탭 유지, 대표 무기·고유 스킬 정보 가독성 개선. 세계관 장문은 화면에서 덜어냄
5. BATTLEFIELDS — 기존 3개 맵 카드 유지 및 플레이 정보 강조
6. WORLD — 정전·기록 회수 세계관 요약 + 기존 챕터 전환 통합
7. JOIN THE BETA — 기존 실데이터 연동 폼 유지

## 꼭 알아둘 점

- **아직 최종 비주얼 이미지 리뉴얼을 하지 않았습니다.** HERO/HOW TO PLAY/AGENTS/BATTLEFIELDS 모두 기존 이미지를 임시로 재사용합니다. 현재 슬라이드 이미지는 최종 합의한 1인칭 FPS 장면과 다를 수 있습니다.
- `src/App.js`의 `heroSlides`와 `howSteps` 배열에서 `image` 파일명을 나중에 새 이미지로 교체할 수 있습니다. 에셋은 `public/assets/`에 놓으세요.
- 이 ZIP에는 사용자 환경설정 보호를 위해 `.env`를 포함하지 않았습니다. **원래 프로젝트의 `.env`를 그대로 유지**해야 Google Sheets 전송 주소가 적용됩니다. `.env`를 GitHub 공개 저장소에 커밋하지 마세요.
- `package.json`의 `homepage`는 원본 값을 그대로 유지했습니다. GitHub Pages 재배포 전 실제 배포 주소와 일치하는지 확인해야 합니다. 저장소와 주소를 모르는 상태에서 임의로 수정하지 않았습니다.
- 기존 배포 페이지와 충돌하지 않도록 수정은 **로컬 복사본**에서 먼저 테스트하고, 완료 후에 배포하세요.

## 실행 및 확인

```
npm install
npm start
```

- HERO 수동 버튼, HOW TO PLAY 세 버튼, ARSENAL 세 항목, AGENTS 일곱 탭, WORLD 챕터 세 버튼을 클릭해 보세요.
- 베타 신청 테스트 시에는 기존 `.env`가 필요하며, 테스트용 정보로 시트 저장을 확인하세요.
- 재배포는 실제 GitHub Pages 설정 및 현재 사용 중인 배포 방식에 맞춰 진행하세요. `npm run build`는 빌드 확인 명령이며, 빌드만으로 사이트가 자동 갱신되지는 않습니다.
