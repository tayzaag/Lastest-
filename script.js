const openButton = document.getElementById('openInvite');
const weddingMusic = document.getElementById('weddingMusic');
const musicToggle = document.getElementById('musicToggle');

function updateMusicButton(isPlaying) {
  musicToggle.innerHTML = isPlaying
    ? '<span aria-hidden="true">♫</span> Pause music'
    : '<span aria-hidden="true">♫</span> Play music';
  musicToggle.setAttribute('aria-pressed', String(isPlaying));
}

async function playWeddingMusic() {
  try {
    await weddingMusic.play();
    updateMusicButton(true);
  } catch (error) {
    // If playback is blocked, the visible Play music button remains available.
    updateMusicButton(false);
  }
}

openButton.addEventListener('click', () => {
  document.getElementById('invitation').scrollIntoView({ behavior: 'smooth' });
  playWeddingMusic();
});

musicToggle.addEventListener('click', () => {
  if (weddingMusic.paused) {
    playWeddingMusic();
  } else {
    weddingMusic.pause();
    updateMusicButton(false);
  }
});

weddingMusic.addEventListener('ended', () => updateMusicButton(false));

function updateCountdown() {
  // Wedding date shown in the invitation: 1 January 2027.
  const target = new Date('2027-01-01T00:00:00+06:30').getTime();
  const remaining = Math.max(0, target - Date.now());
  const day = 86400000, hour = 3600000, minute = 60000;
  document.getElementById('days').textContent = Math.floor(remaining / day);
  document.getElementById('hours').textContent = String(Math.floor((remaining % day) / hour)).padStart(2, '0');
  document.getElementById('minutes').textContent = String(Math.floor((remaining % hour) / minute)).padStart(2, '0');
  document.getElementById('seconds').textContent = String(Math.floor((remaining % minute) / 1000)).padStart(2, '0');
}
updateCountdown();
setInterval(updateCountdown, 1000);
