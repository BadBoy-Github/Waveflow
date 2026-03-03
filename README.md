# Web Music Player (HTML, CSS, JavaScript)

Simple, modern web-based music player that runs entirely in the browser with no build tools.

## Features

- Playlist with song **title**, **artist**, and **duration**
- **Play / pause / next / previous** controls
- **Progress bar** with current time and total duration
- Click on a song in the playlist to start playing it
- Keyboard shortcuts: **Space** (play/pause), **← / →** (previous/next)

## Getting started

1. **Add your audio files**

   - Put your audio files into the `songs` folder in the project root.
   - Example:
     - `songs/song1.mp3`
     - `songs/song2.mp3`
     - `songs/song3.mp3`

2. **Update the playlist (optional)**

   - Open `script.js`.
   - Edit the `playlist` array at the top to match your real file names and metadata:

   ```js
   const playlist = [
     {
       title: "My Track",
       artist: "My Artist",
       src: "songs/my-track.mp3",
       duration: "3:21",
     },
   ];
   ```

3. **Open the app**

   - Double-click `index.html` to open it in your browser, **or**
   - Serve the folder with any static-file server (for example, `npx serve .` if you have Node.js installed).

No additional dependencies are required; everything is plain HTML, CSS, and JavaScript.

