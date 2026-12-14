/**
 * SHIFT BETA ACCESS — Google Apps Script
 *
 * 1) Google Sheets에서 확장 프로그램 > Apps Script
 * 2) 이 코드를 붙여넣고 저장
 * 3) 배포 > 새 배포 > 웹 앱
 * 4) 실행 사용자: 나
 * 5) 액세스: 모든 사용자
 * 6) 배포 후 생성되는 /exec URL을 React의 .env에 넣습니다.
 */

const SHEET_NAME = 'Beta Applicants';

function setupSheet() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(SHEET_NAME);

  if (!sheet) {
    sheet = ss.insertSheet(SHEET_NAME);
  }

  if (sheet.getLastRow() === 0) {
    sheet.appendRow([
      '이름',
      '이메일',
      '전화번호',
      '신청일시',
      '유입경로'
    ]);
    sheet.setFrozenRows(1);
  }

  return sheet;
}

function doGet() {
  return ContentService
    .createTextOutput(JSON.stringify({
      ok: true,
      service: 'SHIFT BETA ACCESS'
    }))
    .setMimeType(ContentService.MimeType.JSON);
}

function doPost(e) {
  try {
    const sheet = setupSheet();
    const p = e && e.parameter ? e.parameter : {};

    const name = String(p.name || '').trim();
    const email = String(p.email || '').trim();
    const phone = String(p.phone || '').trim();
    const source = String(p.source || 'SHIFT LANDING').trim();
    const submittedAt = String(p.submittedAt || new Date().toISOString()).trim();

    if (!name || !email || !phone) {
      return jsonResponse({
        ok: false,
        message: '필수 입력값이 없습니다.'
      });
    }

    sheet.appendRow([
      name,
      email,
      phone,
      submittedAt,
      source
    ]);

    return jsonResponse({
      ok: true,
      message: '저장되었습니다.'
    });

  } catch (error) {
    return jsonResponse({
      ok: false,
      message: error.toString()
    });
  }
}

function jsonResponse(data) {
  return ContentService
    .createTextOutput(JSON.stringify(data))
    .setMimeType(ContentService.MimeType.JSON);
}
