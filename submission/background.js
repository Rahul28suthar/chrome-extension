chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message.action === "getTabTitle") {
    chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
      if (tabs && tabs.length > 0) {
        sendResponse({ title: tabs[0].title });
      } else {
        sendResponse({ title: "No active tab found" });
      }
    });
    return true; // Keeps the message channel open
  }
});
