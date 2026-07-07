function runMappingTest() {
  const customerMappings = loadCustomerMappings_();
  const productMappings = loadProductMappings_();

  Logger.log("Customer mappings found: " + customerMappings.length);
  Logger.log("Product mappings found: " + productMappings.length);

  customerMappings.forEach(row => {
    Logger.log(row.detectionText + " → " + row.customerGroup + " / " + row.branch);
  });

  productMappings.forEach(row => {
    Logger.log(row.alias + " → " + row.sku);
  });

  Logger.log("MAPPING TEST COMPLETE");
}

function loadCustomerMappings_() {
  const ss = SpreadsheetApp.openById(CONFIG.SPREADSHEET_ID);
  const sheet = ss.getSheetByName("Customer Mapping");
  if (!sheet) throw new Error("Customer Mapping sheet not found");

  const values = sheet.getDataRange().getValues();
  const headers = values.shift();

  const detectionCol = headers.indexOf("Detection Text");
  const groupCol = headers.indexOf("Customer Group");
  const branchCol = headers.indexOf("Branch");

  if (detectionCol === -1 || groupCol === -1 || branchCol === -1) {
    throw new Error("Customer Mapping headers must be: Detection Text | Customer Group | Branch");
  }

  return values
    .filter(row => row[detectionCol])
    .map(row => ({
      detectionText: String(row[detectionCol]).trim(),
      customerGroup: String(row[groupCol]).trim(),
      branch: String(row[branchCol]).trim()
    }));
}

function loadProductMappings_() {
  const ss = SpreadsheetApp.openById(CONFIG.SPREADSHEET_ID);
  const sheet = ss.getSheetByName("Product Mapping");
  if (!sheet) throw new Error("Product Mapping sheet not found");

  const values = sheet.getDataRange().getValues();
  const headers = values.shift();

  const aliasCol = headers.indexOf("Alias");
  const skuCol = headers.indexOf("SKU");

  if (aliasCol === -1 || skuCol === -1) {
    throw new Error("Product Mapping headers must be: Alias | SKU");
  }

  return values
    .filter(row => row[aliasCol])
    .map(row => ({
      alias: String(row[aliasCol]).trim(),
      sku: String(row[skuCol]).trim()
    }));
}