// 반쪽이 잡기 - 모두의 순위표 (구글 시트 Apps Script)
// 이 코드를 구글 시트의 [확장 프로그램 > Apps Script]에 통째로 붙여넣고 웹 앱으로 배포하세요.
// 시트에는 시간, 별명, 점수, 레벨만 저장됩니다. (실명·연락처는 받지 않음)

const SHEET_NAME = '순위';
const TOP_N = 10;

function sheet_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let s = ss.getSheetByName(SHEET_NAME);
  if (!s) {
    s = ss.insertSheet(SHEET_NAME);
    s.appendRow(['시간', '별명', '점수', '레벨']);
  }
  return s;
}

function out_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}

// 같은 별명은 가장 높은 점수 하나만 순위에 보여줌
function top_() {
  const rows = sheet_().getDataRange().getValues().slice(1);
  const best = {};
  rows.forEach(function (r) {
    const name = String(r[1]);
    const score = Number(r[2]);
    const level = Number(r[3]);
    if (!name) return;
    if (!best[name] || score > best[name].score) best[name] = { name: name, score: score, level: level };
  });
  return Object.keys(best).map(function (k) { return best[k]; })
    .sort(function (a, b) { return b.score - a.score; })
    .slice(0, TOP_N);
}

function doGet(e) {
  const p = (e && e.parameter) || {};
  if (p.action === 'add') {
    const name = String(p.name || '')
      .replace(/[<>&"'\\]/g, '')
      .replace(/^[=+\-@]+/, '')   // 시트 수식으로 바뀌지 않게
      .trim()
      .slice(0, 10);
    const score = Math.floor(Number(p.score));
    const level = Math.floor(Number(p.level));
    if (!name || !(score >= 0 && score <= 300) || !(level >= 1 && level <= 5)) {
      return out_({ ok: false, error: '잘못된 값' });
    }
    const lock = LockService.getScriptLock();
    lock.waitLock(5000);
    try {
      sheet_().appendRow([new Date(), name, score, level]);
    } finally {
      lock.releaseLock();
    }
  }
  return out_({ ok: true, top: top_() });
}
