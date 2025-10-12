// Background service worker for Chrome Extension
// Handles extension lifecycle and communication between components

chrome.runtime.onInstalled.addListener((details) => {
  if (details.reason === 'install') {
    console.log('AI Email Assistant extension installed');
    
    // Set default settings
    chrome.storage.local.set({
      emailSettings: {
        tone: 'friendly',
        style: 'conversational',
        length: 'medium',
        enableProofreader: true,
        enableRewriter: true,
      }
    });
  }
});

// Handle messages from content scripts and popup
chrome.runtime.onMessage.addListener((message, _sender, sendResponse) => {
  switch (message.action) {
    case 'getSettings':
      chrome.storage.local.get(['emailSettings'], (result) => {
        sendResponse({ settings: result.emailSettings });
      });
      return true; // Keep message channel open for async response

    case 'saveSettings':
      chrome.storage.local.set({ emailSettings: message.settings }, () => {
        sendResponse({ success: true });
      });
      return true;

    case 'checkGmailActive':
      chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
        const isGmailActive = tabs[0]?.url?.includes('mail.google.com') || false;
        sendResponse({ isGmailActive });
      });
      return true;

    default:
      sendResponse({ error: 'Unknown action' });
  }
});

// Handle tab updates to inject content script when needed
chrome.tabs.onUpdated.addListener((_tabId, changeInfo, tab) => {
  if (changeInfo.status === 'complete' && tab.url?.includes('mail.google.com')) {
    // Content script will be automatically injected via manifest
    console.log('Gmail tab detected, content script ready');
  }
});

// Handle extension icon click
chrome.action.onClicked.addListener((tab) => {
  if (tab.url?.includes('mail.google.com')) {
    // Open popup (handled by manifest)
    console.log('Extension icon clicked on Gmail');
  }
});

// Keep service worker alive
chrome.runtime.onStartup.addListener(() => {
  console.log('AI Email Assistant service worker started');
});
