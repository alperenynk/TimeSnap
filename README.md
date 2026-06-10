# TimeSnap ⏱️

Never lose track of your favorite moments while watching YouTube videos.

TimeSnap is a lightweight Chrome extension that lets you instantly insert the current YouTube video timestamp into the comment section using a keyboard shortcut.

## Features

* 🎬 Capture the current timestamp from any YouTube video
* ⌨️ Simple keyboard shortcut: **Ctrl + Q**
* 💬 Automatically inserts the timestamp into the YouTube comment box
* ➕ Appends multiple timestamps line by line
* ⚡ Works instantly without leaving the video player

## How It Works

While watching a YouTube video:

1. Click on the comment box.
2. Press **Ctrl + Q**.
3. The current playback time will be inserted automatically.
4. Press the shortcut again to add additional timestamps.

Example:

```
0:45
2:18
5:32
12:07
```

## Installation (Developer Mode)

Since this extension is not published on the Chrome Web Store, you can install it manually.

1. Clone or download this repository.

```bash
git clone https://github.com/alperenynk/TimeSnap.git
```

2. Open Chrome and navigate to:

```
chrome://extensions/
```

3. Enable **Developer mode**.

4. Click **Load unpacked**.

5. Select the project folder.

6. Open YouTube and enjoy using TimeSnap.

## Technologies Used

* HTML
* CSS
* JavaScript
* Chrome Extension Manifest V3

## Permissions

TimeSnap does not request any special permissions.

The extension only runs on:

```
https://www.youtube.com/*
https://m.youtube.com/*
```
