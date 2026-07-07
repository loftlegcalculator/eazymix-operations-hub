/**
 * Spreadsheet Functions
 */

function openOrderBoard() {

  const ss = SpreadsheetApp.openById(CONFIG.SPREADSHEET_ID);

  const sheet = ss.getSheetByName(CONFIG.SHEET_NAME);

  if (!sheet) {

    throw new Error(
      "Sheet '" +
      CONFIG.SHEET_NAME +
      "' not found."
    );

  }

  return sheet;

}

function getHeaders(sheet) {

  return sheet
    .getRange(
      CONFIG.HEADER_ROW,
      1,
      1,
      sheet.getLastColumn()
    )
    .getValues()[0];

}