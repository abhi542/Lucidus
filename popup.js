// popup.js

const FOCUS_MODE_KEY = 'focusModeEnabled';
const toggle = document.getElementById('focus-toggle');
const statusText = document.getElementById('status-text');
const statusIcon = document.getElementById('status-icon');

// Load current state
chrome.storage.local.get([FOCUS_MODE_KEY], (result) => {
    const isEnabled = result[FOCUS_MODE_KEY] !== false;
    toggle.checked = isEnabled;
    updateUI(isEnabled);
});

// Handle toggle changes
toggle.addEventListener('change', () => {
    const isEnabled = toggle.checked;
    chrome.storage.local.set({ [FOCUS_MODE_KEY]: isEnabled }, () => {
        updateUI(isEnabled);
    });
});

function updateUI(isEnabled) {
    if (isEnabled) {
        statusText.textContent = 'Focus Mode Enabled';
        statusIcon.className = 'status-icon enabled';
    } else {
        statusText.textContent = 'Focus Mode Disabled';
        statusIcon.className = 'status-icon disabled';
    }
}
