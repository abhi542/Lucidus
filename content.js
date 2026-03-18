// content.js

const FOCUS_MODE_KEY = 'focusModeEnabled';
let isFocusModeEnabled = true;

function updateMode() {
    const root = document.documentElement;
    root.classList.toggle('yt-focus-mode-on', isFocusModeEnabled);

    if (isFocusModeEnabled) {
        const path = window.location.pathname;
        // Standard redirection guard
        if (path === '/' || path === '/feed/trending' || path === '/feed/explore' || path.startsWith('/shorts')) {
            window.location.href = '/feed/subscriptions';
        }
    }
}

// Initial Load
chrome.storage.local.get([FOCUS_MODE_KEY], (result) => {
    isFocusModeEnabled = result[FOCUS_MODE_KEY] !== false;
    updateMode();
});

// Watch for changes
chrome.storage.onChanged.addListener((changes) => {
    if (changes[FOCUS_MODE_KEY]) {
        isFocusModeEnabled = changes[FOCUS_MODE_KEY].newValue !== false;
        updateMode();
    }
});

// Handle YouTube SPA navigation
document.addEventListener('yt-navigate-finish', updateMode);

// Run once immediately
updateMode();
console.log('YouTube Focus Mode (Minimal) Active');
