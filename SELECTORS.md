# Selector Documentation: YouTube Focus Mode

This document outlines the DOM selectors used to identify and remove addictive or distracting elements from YouTube.

## Core Strategy
We use a combination of tag-based, attribute-based, and hierarchical selectors to ensure resilience against minor YouTube UI updates.

| Feature | Primary Selector | Toggle Identifier | Reason/Strategy |
| :--- | :--- | :--- | :--- |
| **Homepage Feed** | `ytd-browse[page-subtype="home"]` | `focusModeEnabled` | Targets the main browse container only when it is acting as the "home" feed. |
| **Shorts Shelves** | `ytd-rich-shelf-renderer`, `ytd-reel-shelf-renderer` | `hideShortsEnabled` | Targets the specialized horizontal shelves used for Shorts. |
| **Shorts Sidebar** | `ytd-guide-entry-renderer:has(a[title="Shorts"])` | `hideShortsEnabled` | Targets the sidebar navigation link for Shorts. |
| **Shorts in Search** | `ytd-video-renderer:has(a[href^="/shorts/"])` | `hideShortsEnabled` | Targets individual search results that are Shorts. |
| **Watch Sidebar** | `#secondary`, `ytd-watch-next-secondary-results-renderer` | `hideSidebarEnabled` | Targets the entire recommendation column on the watch page. |
| **End Screens** | `.ytp-ce-element`, `.ytp-endscreen-content` | `hideSidebarEnabled` | Targets the interactive boxes at the end of videos. |
| **Comments** | `#comments` | `hideCommentsEnabled` | Standard ID for the comments section. |
| **Ad Containers** | `#masthead-ad`, `ytd-ad-slot-renderer` | *Always Hiden* | Targets common top-level ad injection points. |

## Fallback Strategies
1. **Attribute Matching**: If class names change, we rely on `page-subtype` or `is-shorts` attributes which are harder for YouTube to change without breaking their own logic.
2. **Path Matching**: If a container selector fails, we scan all `<a>` tags for `href` patterns like `/shorts/` and remove their closest rendering parent.
3. **MutationObserver**: Ensures that even elements loaded via infinite scroll or AJAX are captured immediately.
