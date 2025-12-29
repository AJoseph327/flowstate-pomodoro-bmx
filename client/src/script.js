// ====== MOTIVATIONAL MESSAGES (40 lines) ======
const motivationalMessages = [
  // Disciplined & Intense
  "Stay locked in.",
  "This is the grind.",
  "No distractions.",
  "Commit or quit.",
  "Focus is a superpower.",
  "Execute flawlessly.",
  "Your future self is watching.",
  "Beast mode activated.",
  "This is what winners do.",
  "No shortcuts, only shortcuts don't work.",
  
  // Calm & Present
  "Breathe. You've got this.",
  "One moment at a time.",
  "Be here now.",
  "Quiet your mind.",
  "This is your time.",
  "Embrace the silence.",
  "Flow state unlocked.",
  "Just you and the work.",
  "Stillness breeds clarity.",
  "You are enough.",
  
  // Witty Gen Z (but not cringe)
  "No cap, you're in the zone.",
  "This is main character energy.",
  "Vibes immaculate.",
  "You're built different.",
  "Go off, bestie.",
  "The algorithm fears you.",
  "Serving focus, period.",
  "It's giving productivity.",
  "Slay this session.",
  "Ate and left no crumbs.",
  
  // Mixed / Balanced
  "Progress over perfection.",
  "Keep the momentum.",
  "You're stronger than yesterday.",
  "Depth over distractions.",
  "Small wins compound.",
  "Trust the process.",
  "Your attention is gold.",
  "Build something real.",
  "Show up for yourself.",
  "Every second counts."
];

// ====== MUSIC NOTES CHARACTERS ======
const noteCharacters = ['♪', '♫', '♬', '♭', '♮'];
const noteColors = [
  'rgba(255, 20, 147, 0.8)',    // Deep pink
  'rgba(255, 140, 0, 0.8)',     // Orange
  'rgba(200, 100, 255, 0.8)',   // Purple
  'rgba(255, 69, 0, 0.8)',      // Red-orange
  'rgba(255, 105, 180, 0.8)',   // Hot pink
];

// ====== TIMER STATE ======
let timerState = {
  isRunning: false,
  selectedMinutes: null,
  startTime: null,
  endTime: null,
  paused: false,
  pausedTime: null,
  musicActive: false,
  nowPlaying: '',
};

// ====== DOM ELEMENTS ======
const timerDisplay = document.getElementById('timerDisplay');
const sessionSetup = document.getElementById('sessionSetup');
const lockInBtn = document.getElementById('lockInBtn');
const countdownOverlay = document.getElementById('countdownOverlay');
const countdownNumber = document.getElementById('countdownNumber');
const musicModal = document.getElementById('musicModal');
const musicNoteSlider = document.getElementById('intensitySlider');
const intensityControl = document.getElementById('intensityControl');
const notesContainer = document.getElementById('notesContainer');
const motivationalPill = document.getElementById('motivationalPill');
const motivationalText = document.getElementById('motivationalText');
const nowPlayingLabel = document.getElementById('nowPlayingLabel');
const nowPlayingInput = document.getElementById('nowPlayingInput');
const silenceBtn = document.getElementById('silenceBtn');
const cassetteDoor = document.querySelector('.cassette-door');
const presetBtns = document.querySelectorAll('.preset-btn');
const customMinutesInput = document.getElementById('customMinutes');
const speakers = document.querySelectorAll('.speaker');

// ====== PRESET BUTTON SELECTION ======
presetBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    presetBtns.forEach(b => b.classList.remove('selected'));
    btn.classList.add('selected');
    timerState.selectedMinutes = parseInt(btn.dataset.minutes);
    customMinutesInput.value = '';
  });
});

// ====== CUSTOM MINUTES INPUT ======
customMinutesInput.addEventListener('input', (e) => {
  const value = parseInt(e.target.value);
  if (value && value > 0 && value <= 180) {
    presetBtns.forEach(b => b.classList.remove('selected'));
    timerState.selectedMinutes = value;
  } else {
    timerState.selectedMinutes = null;
  }
});

// ====== LOCK IN BUTTON ======
lockInBtn.addEventListener('click', () => {
  if (timerState.selectedMinutes) {
    startCountdown();
  }
});

// ====== START COUNTDOWN (3, 2, 1, lock in) ======
async function startCountdown() {
  sessionSetup.style.opacity = '0';
  sessionSetup.style.pointerEvents = 'none';
  countdownOverlay.classList.add('active');
  
  for (let i = 3; i > 0; i--) {
    countdownNumber.textContent = i;
    await new Promise(resolve => setTimeout(resolve, 1000));
  }
  
  countdownNumber.textContent = 'LOCK IN';
  await new Promise(resolve => setTimeout(resolve, 800));
  
  countdownOverlay.classList.remove('active');
  
  // Close cassette door
  cassetteDoor.classList.add('closed');
  
  // Wait for door animation, then start timer and show music modal
  await new Promise(resolve => setTimeout(resolve, 700));
  
  timerState.isRunning = true;
  timerState.startTime = Date.now();
  timerState.endTime = timerState.startTime + (timerState.selectedMinutes * 60 * 1000);
  
  musicModal.classList.add('active');
  
  // Start animation loop
  animateTimer();
  
  // Start motivational message loop (4-6 minutes between messages)
  startMotivationalLoop();
}

// ====== SILENCE MODE ======
silenceBtn.addEventListener('click', () => {
  timerState.musicActive = false;
  timerState.nowPlaying = 'Silence mode';
  nowPlayingLabel.textContent = 'Silence mode';
  musicModal.classList.remove('active');
  speakers.forEach(speaker => speaker.classList.remove('active'));
  intensityControl.classList.remove('active');
  stopNoteEmission();
});

// ====== SPOTIFY / APPLE MUSIC LINKS ======
document.querySelectorAll('.spotify-btn, .apple-btn').forEach(btn => {
  btn.addEventListener('click', (e) => {
    if (btn.classList.contains('spotify-btn')) {
      timerState.musicActive = true;
      timerState.nowPlaying = 'Spotify';
    } else {
      timerState.musicActive = true;
      timerState.nowPlaying = 'Apple Music';
    }
    
    const userInput = nowPlayingInput.value.trim();
    if (userInput) {
      timerState.nowPlaying = userInput;
      nowPlayingLabel.textContent = userInput;
    } else {
      nowPlayingLabel.textContent = timerState.nowPlaying;
    }
    
    musicModal.classList.remove('active');
    speakers.forEach(speaker => speaker.classList.add('active'));
    intensityControl.classList.add('active');
    startNoteEmission();
  });
});

// ====== NOW PLAYING INPUT ======
nowPlayingInput.addEventListener('keypress', (e) => {
  if (e.key === 'Enter') {
    const userInput = nowPlayingInput.value.trim();
    if (userInput) {
      timerState.musicActive = true;
      timerState.nowPlaying = userInput;
      nowPlayingLabel.textContent = userInput;
      musicModal.classList.remove('active');
      speakers.forEach(speaker => speaker.classList.add('active'));
      intensityControl.classList.add('active');
      startNoteEmission();
    }
  }
});

// ====== TIMER ANIMATION LOOP ======
function animateTimer() {
  const update = () => {
    if (!timerState.isRunning) return;
    
    const now = Date.now();
    const remaining = Math.max(0, timerState.endTime - now);
    
    const minutes = Math.floor(remaining / 60000);
    const seconds = Math.floor((remaining % 60000) / 1000);
    
    const timeStr = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
    timerDisplay.textContent = timeStr;
    
    if (remaining <= 0) {
      // Timer finished
      timerState.isRunning = false;
      onTimerComplete();
    } else {
      requestAnimationFrame(update);
    }
  };
  
  requestAnimationFrame(update);
}

// ====== TIMER COMPLETE ======
function onTimerComplete() {
  timerDisplay.textContent = '00:00';
  countdownOverlay.classList.add('active');
  countdownNumber.textContent = '✓';
  countdownNumber.style.fontSize = '8rem';
  
  speakers.forEach(speaker => speaker.classList.remove('active'));
  intensityControl.classList.remove('active');
  stopNoteEmission();
  
  setTimeout(() => {
    countdownOverlay.classList.remove('active');
    resetSession();
  }, 2000);
}

// ====== RESET SESSION ======
function resetSession() {
  timerState = {
    isRunning: false,
    selectedMinutes: null,
    startTime: null,
    endTime: null,
    paused: false,
    pausedTime: null,
    musicActive: false,
    nowPlaying: '',
  };
  
  sessionSetup.style.opacity = '1';
  sessionSetup.style.pointerEvents = 'auto';
  cassetteDoor.classList.remove('closed');
  timerDisplay.textContent = '25:00';
  nowPlayingLabel.textContent = '';
  presetBtns.forEach(b => b.classList.remove('selected'));
  presetBtns[0].classList.add('selected');
  timerState.selectedMinutes = 25;
}

// ====== MUSIC NOTE EMISSION ======
let noteEmissionInterval = null;

function startNoteEmission() {
  const speakerLeft = document.querySelector('.speaker-left');
  const speakerRight = document.querySelector('.speaker-right');
  
  const emitFromSpeaker = (speaker) => {
    const intensity = parseInt(musicNoteSlider.value) / 100;
    
    // Base emission: 2 notes per second, modified by intensity
    if (Math.random() > (1 - intensity * 0.8)) {
      const rect = speaker.getBoundingClientRect();
      const x = rect.left + rect.width / 2;
      const y = rect.top + rect.height / 2;
      
      const note = document.createElement('div');
      note.className = 'music-note';
      note.textContent = noteCharacters[Math.floor(Math.random() * noteCharacters.length)];
      note.style.left = x + 'px';
      note.style.top = y + 'px';
      note.style.color = noteColors[Math.floor(Math.random() * noteColors.length)];
      note.style.setProperty('--drift', (Math.random() - 0.5) * 80 + 'px');
      
      notesContainer.appendChild(note);
      
      setTimeout(() => note.remove(), 3000);
    }
  };
  
  noteEmissionInterval = setInterval(() => {
    emitFromSpeaker(speakerLeft);
    emitFromSpeaker(speakerRight);
  }, 50);
}

function stopNoteEmission() {
  if (noteEmissionInterval) {
    clearInterval(noteEmissionInterval);
    noteEmissionInterval = null;
  }
  notesContainer.innerHTML = '';
}

// ====== INTENSITY SLIDER ======
musicNoteSlider.addEventListener('input', (e) => {
  // Intensity changes affect note emission rate in real-time
});

// ====== MOTIVATIONAL MESSAGE LOOP ======
let motivationalInterval = null;

function startMotivationalLoop() {
  const showMessage = () => {
    const randomMessage = motivationalMessages[Math.floor(Math.random() * motivationalMessages.length)];
    motivationalText.textContent = randomMessage;
    motivationalPill.style.animation = 'none';
    
    // Trigger reflow to restart animation
    void motivationalPill.offsetWidth;
    motivationalPill.style.animation = 'pillFadeInOut 4s ease-in-out';
    
    // Random interval: 4-6 minutes
    const nextInterval = (4 + Math.random() * 2) * 60 * 1000;
    motivationalInterval = setTimeout(showMessage, nextInterval);
  };
  
  // First message after 1 minute
  motivationalInterval = setTimeout(showMessage, 60000);
}

// ====== INITIALIZE ======
function init() {
  // Set initial state
  timerState.selectedMinutes = 25;
  presetBtns[0].classList.add('selected');
  timerDisplay.textContent = '25:00';
  
  // Update timer display in real time even when session hasn't started
  const updateDisplayInterval = setInterval(() => {
    if (!timerState.isRunning) {
      // Just display the selected minutes
      if (timerState.selectedMinutes) {
        timerDisplay.textContent = `${String(timerState.selectedMinutes).padStart(2, '0')}:00`;
      }
    }
  }, 100);
}

// Inject SVG gradients into the blob background
function injectBlobGradients() {
  const svg = document.querySelector('.blob-svg');
  const defsElement = svg.querySelector('defs');
  
  const gradients = [
    {
      id: 'grad1',
      stops: [
        { offset: '0%', color: 'rgb(80, 20, 100)' },
        { offset: '100%', color: 'rgb(220, 50, 150)' }
      ]
    },
    {
      id: 'grad2',
      stops: [
        { offset: '0%', color: 'rgb(150, 30, 80)' },
        { offset: '100%', color: 'rgb(255, 140, 0)' }
      ]
    },
    {
      id: 'grad3',
      stops: [
        { offset: '0%', color: 'rgb(100, 20, 150)' },
        { offset: '100%', color: 'rgb(220, 50, 150)' }
      ]
    },
    {
      id: 'grad4',
      stops: [
        { offset: '0%', color: 'rgb(200, 50, 100)' },
        { offset: '100%', color: 'rgb(100, 20, 180)' }
      ]
    }
  ];
  
  gradients.forEach(grad => {
    const linearGradient = document.createElementNS('http://www.w3.org/2000/svg', 'linearGradient');
    linearGradient.setAttribute('id', grad.id);
    linearGradient.setAttribute('x1', '0%');
    linearGradient.setAttribute('y1', '0%');
    linearGradient.setAttribute('x2', '100%');
    linearGradient.setAttribute('y2', '100%');
    
    grad.stops.forEach(stop => {
      const stopElement = document.createElementNS('http://www.w3.org/2000/svg', 'stop');
      stopElement.setAttribute('offset', stop.offset);
      stopElement.setAttribute('stop-color', stop.color);
      linearGradient.appendChild(stopElement);
    });
    
    defsElement.appendChild(linearGradient);
  });
}

// Initialize on load
document.addEventListener('DOMContentLoaded', () => {
  injectBlobGradients();
  init();
});

// Ensure timer stays accurate even if tab loses focus
document.addEventListener('visibilitychange', () => {
  // The animateTimer function uses Date.now() which is always accurate
  // regardless of tab visibility, so no special handling needed
});
