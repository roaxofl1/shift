# SHIFT Google Sheets 개인정보 수집 연동

## 1. Google Sheets 만들기
새 Google 스프레드시트를 만들고 아무 셀도 비워둔 상태로 둡니다.

## 2. Apps Script 열기
스프레드시트 상단 메뉴:
확장 프로그램 → Apps Script

`google-apps-script/Code.gs` 내용을 붙여넣고 저장합니다.

## 3. 시트 헤더 만들기
Apps Script 편집기에서 `setupSheet` 함수를 한 번 실행하면
`Beta Applicants` 시트와 아래 헤더가 자동으로 생성됩니다.

이름 | 이메일 | 전화번호 | 신청일시 | 유입경로

## 4. 웹 앱으로 배포
Apps Script:
배포 → 새 배포 → 유형: 웹 앱

- 실행 사용자: 나
- 액세스 권한: 모든 사용자

배포합니다.

## 5. /exec 주소 복사
배포 후 아래 형태의 URL을 복사합니다.

https://script.google.com/macros/s/XXXXXXXX/exec

주의: `/dev`가 아니라 `/exec` 주소를 사용합니다.

## 6. React 프로젝트에 주소 입력
프로젝트 루트의 `.env` 파일:

REACT_APP_SCRIPT_URL=https://script.google.com/macros/s/XXXXXXXX/exec

## 7. 다시 실행
환경변수는 개발 서버 시작 시 읽히므로 기존 `npm start`를 종료한 후 다시 실행합니다.

npm start

## 8. 제출 테스트
랜딩페이지에서 JOIN THE BETA를 누르고
이름 / 이메일 / 전화번호 / 개인정보 동의를 입력합니다.

제출 후 Google Sheets의 `Beta Applicants`에 한 줄이 추가되어야 합니다.

## 저장 데이터
- 이름
- 이메일
- 전화번호
- 신청일시
- 유입경로

## 개인정보 안내
과제용 구현이며, 실제 서비스로 운영할 경우 개인정보처리방침, 보관기간, 이용 목적, 파기 절차 등 실제 운영 환경에 맞는 고지와 동의 설계를 별도로 검토해야 합니다.
