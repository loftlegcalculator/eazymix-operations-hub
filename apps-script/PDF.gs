/**
 * PDF Module
 * Version 0.3
 * Extracts text from PDF attachments using Google Drive conversion.
 */

function runPdfTextExtractionTest() {
  Logger.log("==================================");
  Logger.log("Eazymix Operations Hub");
  Logger.log("PDF Text Extraction Test");
  Logger.log("==================================");

  const label = GmailApp.getUserLabelByName(CONFIG.GMAIL_LABEL);
  if (!label) throw new Error("Gmail label not found: " + CONFIG.GMAIL_LABEL);

  const threads = label.getThreads();
  let pdfCount = 0;

  threads.forEach(thread => {
    thread.getMessages().forEach(message => {
      const attachments = message.getAttachments({
        includeInlineImages: false,
        includeAttachments: true
      });

      attachments.forEach(file => {
        if (!isPdfAttachment_(file)) return;

        pdfCount++;

        Logger.log("----------------------------------");
        Logger.log("PDF: " + file.getName());

        const text = extractTextFromPdfAttachment_(file);

        Logger.log("Text length: " + text.length);
        Logger.log("Preview:");
        Logger.log(text.substring(0, 1500));
      });
    });
  });

  Logger.log("----------------------------------");
  Logger.log("PDFs processed: " + pdfCount);

  if (pdfCount === 0) {
    throw new Error("No PDF attachments found in label: " + CONFIG.GMAIL_LABEL);
  }

  Logger.log("==================================");
  Logger.log("PDF TEXT EXTRACTION TEST COMPLETE");
}

function isPdfAttachment_(file) {
  return (
    file.getContentType() === "application/pdf" ||
    file.getName().toLowerCase().endsWith(".pdf")
  );
}

function extractTextFromPdfAttachment_(file) {
  const pdfBlob = Utilities.newBlob(
    file.getBytes(),
    MimeType.PDF,
    file.getName()
  );

  const resource = {
    name: "TEMP OCR - " + file.getName(),
    mimeType: MimeType.GOOGLE_DOCS
  };

  const convertedFile = Drive.Files.create(resource, pdfBlob, {
    ocrLanguage: "en"
  });

  Utilities.sleep(2000);

  const doc = DocumentApp.openById(convertedFile.id);
  const text = doc.getBody().getText();

  DriveApp.getFileById(convertedFile.id).setTrashed(true);

  return text;
}