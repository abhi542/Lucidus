# DNS & Network-Level Ad Blocking Guide

While the **YouTube Focus Mode** extension hides ad containers from the UI, it does not block the underlying network requests. For a truly distraction-free experience without ad scripts running in the background, we recommend using a DNS-level blocker.

## 1. AdGuard DNS (Easiest)
AdGuard provides public DNS servers that automatically filter ads.

### Setup Steps (macOS):
1. Go to **System Settings** > **Network**.
2. Select your active connection (Wi-Fi/Ethernet) and click **Details**.
3. Go to **DNS** and click the `+` button.
4. Add the following addresses:
   - `94.140.14.14`
   - `94.140.15.15`
5. Click **OK** and **Apply**.

## 2. Pi-hole (Advanced)
A Pi-hole is a DNS sinkhole that protects your entire home network.

### Recommended Filter Lists:
- **OISD (Full)**: `https://oish.nl/full.txt` (Comprehensive and stable)
- **StevenBlack/hosts**: `https://raw.githubusercontent.com/StevenBlack/hosts/master/hosts`

### Setup:
- Install on a Raspberry Pi or a Docker container.
- Point your router's DNS settings to the Pi-hole IP address.

## 3. Important Limitations
- **Server-Side Injection**: YouTube frequently experiments with "Server-Side Ad Insertion" (SSAI). This means ads are stitched directly into the video stream.
- **DNS vs. Browser**: DNS blocking cannot block SSAI because the ad comes from the same domain as the video. For these cases, specialized tools like *uBlock Origin* are required to supplement this extension.
