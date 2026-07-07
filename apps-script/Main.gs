/**
 * Eazymix Operations Hub
 * Main Entry Point
 */

function runFoundationTest() {

  Logger.log("================================");
  Logger.log("Eazymix Operations Hub");
  Logger.log("Version " + CONFIG.VERSION);
  Logger.log("================================");

  const sheet = openOrderBoard();

  Logger.log("Spreadsheet opened successfully");

  const headers = getHeaders(sheet);

  Logger.log("Headers found:");

  headers.forEach(h => Logger.log(" - " + h));

  Logger.log("FOUNDATION TEST PASSED");

}