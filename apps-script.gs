// Google Apps Script: paste into script.google.com attached to a Google Sheet.
// Deploy > New deployment > Web app > Execute as: Me > Who has access: Anyone.
const HEADERS = ['Time','Name','Institution','IEEE member','Attended','Rating (1-5)','Most valuable','Improve','Attend again','OK to quote'];
function doPost(e){
  const sh = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
  if (sh.getLastRow() === 0) sh.appendRow(HEADERS);
  const d = JSON.parse(e.postData.contents);
  sh.appendRow([new Date(), d.name, d.institution, d.ieee, d.attended, d.rating, d.valuable, d.improve, d.again, d.quote]);
  return ContentService.createTextOutput('ok');
}
