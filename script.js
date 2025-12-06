// Map of sound names to Audio objects
const sounds = {
  dog: new Audio("sounds/dog.mp3"),
  clap: new Audio("sounds/clap.mp3"),
  pop: new Audio("sounds/pop.mp3"),
  laugh: new Audio("sounds/laugh.mp3")
};

const pads = Array.from(document.querySelectorAll(".pad"));
const volumeSlider = document.getElementById("volume-slider");
const visualizer = document.querySelector(".visualizer");
const muteBtn = document.getElementById("mute-btn");
const themeBtn = document.getElementById("theme-btn");

let isMuted = false;
let lastVolume = volumeSlider.value || 1;

// Ensure all sounds use given volume
function setVolumeForAll(value) {
  Object.values(sounds).forEach(audio => {
    audio.volume = value;
    audio.muted = value === 0;
  });
}

// Initial volume
setVolumeForAll(volumeSlider.value);

// Volume slider listener
volumeSlider.addEventListener("input", () => {
  if (isMuted) {
    // If user moves slider while muted, unmute automatically
    isMuted = false;
    muteBtn.classList.remove("is-muted");
    muteBtn.textContent = "Mute";
    muteBtn.setAttribute("aria-pressed", "false");
  }
  lastVolume = volumeSlider.value;
  setVolumeForAll(lastVolume);
});

// Visualizer control
let visualizerTimeout;

function activateVisualizer() {
  visualizer.classList.add("is-active");

  if (visualizerTimeout) clearTimeout(visualizerTimeout);

  visualizerTimeout = setTimeout(() => {
    visualizer.classList.remove("is-active");
  }, 450);
}

// Play sound and animate pad
function playSound(soundName) {
  const audio = sounds[soundName];
  if (!audio) return;

  const pad = pads.find(p => p.dataset.sound === soundName);
  if (!pad) return;

  audio.currentTime = 0;
  audio.play().catch(err => {
    console.error("Audio play failed:", err);
  });

  pad.classList.add("is-playing");
  setTimeout(() => pad.classList.remove("is-playing"), 200);

  activateVisualizer();
}

// Pad clicks
pads.forEach(pad => {
  pad.addEventListener("click", () => {
    const soundName = pad.dataset.sound;
    playSound(soundName);
  });
});

// Keyboard shortcuts
const keyToSound = {
  q: "dog",
  w: "clap",
  e: "pop",
  r: "laugh"
};

document.addEventListener("keydown", event => {
  const key = event.key.toLowerCase();
  const soundName = keyToSound[key];
  if (!soundName) return;

  event.preventDefault();
  playSound(soundName);
});

// Mute / unmute
muteBtn.addEventListener("click", () => {
  if (!isMuted) {
    isMuted = true;
    muteBtn.classList.add("is-muted");
    muteBtn.textContent = "Unmute";
    muteBtn.setAttribute("aria-pressed", "true");
    lastVolume = volumeSlider.value;
    volumeSlider.value = 0;
    setVolumeForAll(0);
  } else {
    isMuted = false;
    muteBtn.classList.remove("is-muted");
    muteBtn.textContent = "Mute";
    muteBtn.setAttribute("aria-pressed", "false");
    volumeSlider.value = lastVolume || 1;
    setVolumeForAll(volumeSlider.value);
  }
});

// Theme toggle
themeBtn.addEventListener("click", () => {
  const body = document.body;
  const isLight = body.classList.toggle("theme-light");
  themeBtn.textContent = isLight ? "Dark Theme" : "Light Theme";
});
