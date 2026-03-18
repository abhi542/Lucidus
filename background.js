// background.js

const FOCUS_MODE_KEY = 'focusModeEnabled';
const BLOCKED_PATHS = [
  '/',
  '/feed/trending',
  '/feed/explore'
];

// Redirect function
function checkAndRedirect(tabId, url) {
  if (!url) return;

  chrome.storage.local.get([FOCUS_MODE_KEY], (result) => {
    const isFocusModeEnabled = result[FOCUS_MODE_KEY] !== false; // Default to true if not set

    if (isFocusModeEnabled) {
      try {
        const urlObj = new URL(url);
        const path = urlObj.pathname;

        // Redirect home, trending, explore to subscriptions
        if (BLOCKED_PATHS.includes(path) || path.startsWith('/shorts')) {
          chrome.tabs.update(tabId, { url: 'https://www.youtube.com/feed/subscriptions' });
        }
      } catch (e) {
        console.error('Invalid URL:', url);
      }
    }
  });
}

// Monitor tab updates (SPA navigation often updates the URL)
chrome.tabs.onUpdated.addListener((tabId, changeInfo, tab) => {
  if (changeInfo.url && tab.url.includes('youtube.com')) {
    checkAndRedirect(tabId, changeInfo.url);
  }
});

// Handle initial installation/startup
chrome.runtime.onInstalled.addListener(() => {
  chrome.storage.local.set({ [FOCUS_MODE_KEY]: true });
});
