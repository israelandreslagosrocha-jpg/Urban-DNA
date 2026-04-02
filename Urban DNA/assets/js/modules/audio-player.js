// =====================
// 🎵 WINAMP LOGIC (Light Teal Skin Version)
// =====================

const audioPlayer = document.getElementById("audio-player");
let previousVolume = 0.4;
let isMuted = false;
let timerInterval;

// 🎵 PLAYLIST LOGIC
function loadTrack(index) {
    if (index >= 0 && index < playlist.length) {
        currentTrack = index;
        if (audioPlayer) audioPlayer.src = playlist[currentTrack].src;
        updateTrackDisplay();
        updatePlaylistActiveItem();
    }
}

function playTrack(index) {
    if (index !== undefined) {
        loadTrack(index);
    }
    if (audioPlayer) {
        audioPlayer.play().catch(e => console.log('Error playing:', e));
        updatePlayPauseIcons(true);
        startTimer();
    }
    updateTrackDisplay();
}

function nextTrack() {
    currentTrack = (currentTrack + 1) % playlist.length;
    playTrack(currentTrack);
}

function prevTrack() {
    currentTrack = (currentTrack - 1 + playlist.length) % playlist.length;
    playTrack(currentTrack);
}

// 📺 UI UPDATES
function updateTrackDisplay() {
    // Top marquee
    const marquee = document.getElementById('winamp-track-title');
    if (marquee) {
        marquee.textContent = `${currentTrack + 1}. ${playlist[currentTrack].title} (3:00)`;
    }
}

function updatePlaylistActiveItem() {
    const items = document.querySelectorAll('#winamp-playlist-items li');
    items.forEach((item, idx) => {
        if (idx === currentTrack) {
            item.classList.add('active');
        } else {
            item.classList.remove('active');
        }
    });
}

function renderWinampPlaylist() {
    const playlistContainer = document.getElementById('winamp-playlist-items');
    if (!playlistContainer) return;

    playlistContainer.innerHTML = '';
    playlist.forEach((song, index) => {
        const li = document.createElement('li');
        // Placeholder for time, updated when metadata is loaded
        li.innerHTML = `<span>${index + 1}. ${song.title.replace('.mp3', '')}</span> <span id="winamp-pl-time-${index}">--:--</span>`;
        li.onclick = () => playTrack(index);
        if (index === currentTrack) li.classList.add('active');
        playlistContainer.appendChild(li);

        // Fetch the true duration of the song dynamically
        const tempAudio = new Audio(song.src);
        tempAudio.addEventListener('loadedmetadata', () => {
            const mins = Math.floor(tempAudio.duration / 60);
            const secs = Math.floor(tempAudio.duration % 60).toString().padStart(2, '0');
            const timeEle = document.getElementById(`winamp-pl-time-${index}`);
            if (timeEle) {
                timeEle.innerText = `${mins}:${secs}`;
            }
        });
    });
}

// Auto-play next song when current ends
if (audioPlayer) {
    audioPlayer.addEventListener('ended', nextTrack);
    audioPlayer.volume = previousVolume;
}

// ⏯ PLAY/PAUSE LOGIC
function toggleAudio() {
    if (!audioPlayer) return;
    if (audioPlayer.paused) {
        if (audioPlayer.src) {
            audioPlayer.play();
            updatePlayPauseIcons(true);
            startTimer();
        } else {
            playTrack(currentTrack);
        }
    } else {
        audioPlayer.pause();
        updatePlayPauseIcons(false);
        stopTimer();
    }
}

function updatePlayPauseIcons(isPlaying) {
    const playBtn = document.getElementById('play-btn-float');
    const pauseBtn = document.getElementById('pause-btn-float');
    const statusIndicator = document.getElementById('play-status-indicator');

    if (playBtn && pauseBtn) {
        if (isPlaying) {
            playBtn.style.display = 'none';
            pauseBtn.style.display = 'flex'; // Uses flex from CSS
            if (statusIndicator) statusIndicator.textContent = '▶';
        } else {
            playBtn.style.display = 'flex';
            pauseBtn.style.display = 'none';
            if (statusIndicator) statusIndicator.textContent = '❚❚';
        }
    }
}

if (audioPlayer) {
    audioPlayer.addEventListener('play', () => {
        updatePlayPauseIcons(true);
        startTimer();
    });
    audioPlayer.addEventListener('pause', () => {
        updatePlayPauseIcons(false);
        stopTimer();
    });
}

// 🔊 VOLUME CONTROL
function setVolume(val) {
    if (audioPlayer) {
        audioPlayer.volume = val / 100;
        previousVolume = audioPlayer.volume;
        isMuted = val === 0;
    }
    const volumeSlider = document.getElementById('volume-slider');
    if (volumeSlider) volumeSlider.value = val;
}

function toggleMute() {
    // Optional implementation if a mute button is added in the future
}

// ⏱ TIMER AND SEEKBAR
function startTimer() {
    stopTimer();
    timerInterval = setInterval(() => {
        updateTimerDisplay();
        updateSeekBarDisplay();
    }, 1000);
}

function stopTimer() {
    clearInterval(timerInterval);
}

function updateTimerDisplay() {
    if (!audioPlayer) return;
    const timeDisplays = document.querySelectorAll('#winamp-time, #winamp-mini-time');

    timeDisplays.forEach(timeDisplay => {
        if (timeDisplay && !audioPlayer.paused) {
            let mins = Math.floor(audioPlayer.currentTime / 60);
            let secs = Math.floor(audioPlayer.currentTime % 60);
            timeDisplay.textContent = `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
        }
    });
}

function updateSeekBarDisplay() {
    const seekBar = document.getElementById('seek-bar');
    if (seekBar && audioPlayer && audioPlayer.duration) {
        seekBar.value = (audioPlayer.currentTime / audioPlayer.duration) * 100;
    }
}

// Attach seekbar manual scrubbing
document.addEventListener('DOMContentLoaded', () => {
    const seekBar = document.getElementById('seek-bar');
    if (seekBar) {
        seekBar.addEventListener('input', () => {
            if (audioPlayer && audioPlayer.duration) {
                audioPlayer.currentTime = (seekBar.value / 100) * audioPlayer.duration;
                updateTimerDisplay();
            }
        });
    }
    // Initial Render
    renderWinampPlaylist();
    updateTrackDisplay();
    updateTimerDisplay();
});
