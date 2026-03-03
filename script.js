// Basic playlist configuration.
// Put audio files into the "songs" folder and update the `src` paths or metadata as needed.
const playlist = [
  {
    title: "Faded",
    artist: "Alan Walker",
    src: "songs/song1.mp3",
    duration: "3:32",
  },
  {
    title: "On My Way",
    artist: "Alan Walker",
    src: "songs/song2.mp3",
    duration: "3:13",
  },
];

const audio = document.getElementById("audio-element");
const playlistList = document.getElementById("playlist-list");
const trackTitle = document.getElementById("track-title");
const trackArtist = document.getElementById("track-artist");
const currentTimeEl = document.getElementById("current-time");
const totalDurationEl = document.getElementById("total-duration");
const progressBar = document.getElementById("progress-bar");
const progressBg = document.querySelector(".progress-bar-bg");
const playPauseBtn = document.getElementById("play-pause-btn");
const prevBtn = document.getElementById("prev-btn");
const nextBtn = document.getElementById("next-btn");
const playlistCount = document.getElementById("playlist-count");

let currentIndex = 0;
let isPlaying = false;

function formatTime(seconds) {
  if (Number.isNaN(seconds)) return "0:00";
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60)
    .toString()
    .padStart(2, "0");
  return `${m}:${s}`;
}

function renderPlaylist() {
  playlistList.innerHTML = "";

  if (!playlist.length) {
    const li = document.createElement("li");
    li.className = "playlist-empty";
    li.textContent = "No songs configured. Add files to the songs folder.";
    playlistList.appendChild(li);
    return;
  }

  playlist.forEach((track, index) => {
    const li = document.createElement("li");
    li.className = "playlist-item";
    li.dataset.index = index.toString();

    const indexSpan = document.createElement("span");
    indexSpan.className = "playlist-index";
    const indexNumber = document.createElement("span");
    indexNumber.className = "playlist-index-number";
    indexNumber.textContent = (index + 1).toString().padStart(2, "0");

    const playIcon = document.createElement("span");
    playIcon.className = "play-icon";
    for (let i = 0; i < 3; i += 1) {
      const bar = document.createElement("span");
      bar.className = "play-icon-bar";
      playIcon.appendChild(bar);
    }

    indexSpan.appendChild(indexNumber);
    indexSpan.appendChild(playIcon);

    const mainDiv = document.createElement("div");
    mainDiv.className = "playlist-main";

    const titleDiv = document.createElement("div");
    titleDiv.className = "playlist-title";
    titleDiv.textContent = track.title;

    const artistDiv = document.createElement("div");
    artistDiv.className = "playlist-artist";
    artistDiv.textContent = track.artist;

    mainDiv.appendChild(titleDiv);
    mainDiv.appendChild(artistDiv);

    const durationSpan = document.createElement("span");
    durationSpan.className = "playlist-duration";
    durationSpan.textContent = track.duration || "";

    li.appendChild(indexSpan);
    li.appendChild(mainDiv);
    li.appendChild(durationSpan);

    li.addEventListener("click", () => {
      loadTrack(index);
      playAudio();
    });

    playlistList.appendChild(li);
  });

  highlightActiveTrack();

  if (playlistCount) {
    playlistCount.textContent = playlist.length ? `${playlist.length} songs` : "";
  }
}

function highlightActiveTrack() {
  const items = playlistList.querySelectorAll(".playlist-item");
  items.forEach((item) => {
    const idx = Number(item.dataset.index);
    if (idx === currentIndex) {
      item.classList.add("active");
      if (isPlaying) {
        item.classList.add("playing");
      } else {
        item.classList.remove("playing");
      }
    } else {
      item.classList.remove("active");
      item.classList.remove("playing");
    }
  });
}

function loadTrack(index) {
  if (!playlist.length) return;

  if (index < 0) index = playlist.length - 1;
  if (index >= playlist.length) index = 0;

  currentIndex = index;
  const track = playlist[currentIndex];

  audio.src = track.src;
  trackTitle.textContent = track.title;
  trackArtist.textContent = track.artist;
  progressBar.style.width = "0%";
  currentTimeEl.textContent = "0:00";
  totalDurationEl.textContent = track.duration || "0:00";

  highlightActiveTrack();
}

function playAudio() {
  if (!playlist.length) return;
  audio
    .play()
    .then(() => {
      isPlaying = true;
      playPauseBtn.innerHTML = "&#10074;&#10074;"; // pause icon
      highlightActiveTrack();
    })
    .catch(() => {
      // Playback will fail until real files exist; keep UI consistent.
      isPlaying = false;
      playPauseBtn.innerHTML = "&#9654;";
    });
}

function pauseAudio() {
  audio.pause();
  isPlaying = false;
  playPauseBtn.innerHTML = "&#9654;"; // play icon
  highlightActiveTrack();
}

function togglePlayPause() {
  if (!playlist.length) return;
  if (!audio.src) {
    loadTrack(currentIndex);
  }
  if (isPlaying) {
    pauseAudio();
  } else {
    playAudio();
  }
}

function playNext() {
  if (!playlist.length) return;
  loadTrack(currentIndex + 1);
  playAudio();
}

function playPrev() {
  if (!playlist.length) return;
  loadTrack(currentIndex - 1);
  playAudio();
}

function handleTimeUpdate() {
  const { currentTime, duration } = audio;
  currentTimeEl.textContent = formatTime(currentTime);

  if (!Number.isNaN(duration) && duration > 0) {
    totalDurationEl.textContent = formatTime(duration);
    const progress = (currentTime / duration) * 100;
    progressBar.style.width = `${Math.min(Math.max(progress, 0), 100)}%`;
  }
}

function handleSeek(event) {
  if (!playlist.length || !audio.duration || Number.isNaN(audio.duration)) return;

  const rect = progressBg.getBoundingClientRect();
  const clickX = event.clientX - rect.left;
  const ratio = clickX / rect.width;
  const newTime = ratio * audio.duration;
  audio.currentTime = Math.min(Math.max(newTime, 0), audio.duration);
}

// Event wiring
playPauseBtn.addEventListener("click", togglePlayPause);
nextBtn.addEventListener("click", playNext);
prevBtn.addEventListener("click", playPrev);

audio.addEventListener("timeupdate", handleTimeUpdate);
audio.addEventListener("ended", playNext);

progressBg.addEventListener("click", handleSeek);

// Keyboard shortcuts for space/arrow keys
document.addEventListener("keydown", (event) => {
  if (event.target && ["INPUT", "TEXTAREA"].includes(event.target.tagName)) return;

  if (event.code === "Space") {
    event.preventDefault();
    togglePlayPause();
  } else if (event.code === "ArrowRight") {
    playNext();
  } else if (event.code === "ArrowLeft") {
    playPrev();
  }
});

// Initial render
renderPlaylist();
if (playlist.length) {
  loadTrack(0);
}
