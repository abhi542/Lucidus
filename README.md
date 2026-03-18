# Intent-Based Focus for YouTube

**Make your content consumption intentional again.**

This is a behavior-control layer for YouTube, designed to eliminate algorithmic influence and remove addictive UI patterns. It's not a simple ad-blocker; it's an intentionality engine.

## Product Vision
Algorithms are designed to keep you scrolling. **Intent-Based Focus** is designed to keep you centered. By removing discovery loops, you are forced to consume only the content you have intentionally subscribed to.

## Features
- **Intentional Subscriptions**: Automatically redirects Home, Trending, and Explore to your Subscriptions feed.
- **Shorts-Free Existence**: Completely removes Shorts from search results, the homepage shelf, and the sidebar.
- **Distraction-Free Watch Page**: Strips away the sidebar recommendations, end screens, and "Up Next" suggestions.
- **Clean Master Toggle**: A minimalist switch to enable/disable the focus layer instantly.
- **Advanced Navigation Guard**: Efficiently handles YouTube's Single Page Application (SPA) navigation.

## Toggle and View after enabling this extension

<img width="2940" height="1682" alt="image" src="https://github.com/user-attachments/assets/7c1af7be-7833-4251-a54b-d859072891cb" />

## Setup & Installation
1. Download or clone this repository.
2. Open Chrome and navigate to `chrome://extensions/`.
3. Enable **Developer mode** (toggle in the top right).
4. Click **Load unpacked** and select this project folder.
5. Pin the extension to your toolbar for quick access.

## Technical Highlights
- **Engine**: MutationObserver + CSS-based hiding for zero-flicker performance.
- **Manifest**: Manifest V3 compliant.
- **Consistency**: High-quality SVG-based icons for a premium feel.

## Supplementary Guides
- [DNS Ad-Blocking Guide](./DNS_GUIDE.md) - For network-level ad filtration.
- [Selector Documentation](./SELECTORS.md) - Technical details on the DOM control engine.

---
*Intent over Algorithm.*



