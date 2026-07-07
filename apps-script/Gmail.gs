function runGmailTest() {
  Logger.log("==================================");
  Logger.log("Eazymix Operations Hub");
  Logger.log("Gmail Module Test");
  Logger.log("==================================");

  const label = GmailApp.getUserLabelByName(CONFIG.GMAIL_LABEL);
  if (!label) throw new Error("Gmail label not found: " + CONFIG.GMAIL_LABEL);

  Logger.log("✓ Label found");

  const threads = label.getThreads();
  Logger.log("Threads found: " + threads.length);

  let messageCount = 0;
  let pdfCount = 0;

  threads.forEach(thread => {
    const messages = thread.getMessages();

    messages.forEach(message => {
      messageCount++;

      Logger.log("----------------------------------");
      Logger.log("Subject: " + message.getSubject());
      Logger.log("From: " + message.getFrom());
      Logger.log("Date: " + message.getDate());

      const attachments = message.getAttachments({
        includeInlineImages: false,
        includeAttachments: true
      });

      Logger.log("Attachments found: " + attachments.length);

      attachments.forEach(file => {
        Logger.log("Attachment name: " + file.getName());
        Logger.log("Content type: " + file.getContentType());

        if (
          file.getContentType() === "application/pdf" ||
          file.getName().toLowerCase().endsWith(".pdf")
        ) {
          pdfCount++;
          Logger.log("✓ PDF Found: " + file.getName());
        }
      });
    });
  });

  Logger.log("----------------------------------");
  Logger.log("Messages : " + messageCount);
  Logger.log("PDFs     : " + pdfCount);
  Logger.log("==================================");
  Logger.log("GMAIL TEST COMPLETE");
}