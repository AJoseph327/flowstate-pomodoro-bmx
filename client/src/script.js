// ====== MOTIVATIONAL MESSAGES (40 lines) ======
const motivationalMessages = [
  // Unhinged but motivating
  "Your phone is literally crying for attention rn. Ignore it.",
  "Productivity is just being feral about deadlines.",
  "You're not procrastinating, you're strategically avoiding failure. Wait no that's procrastinating.",
  "Imagine explaining to your future self why you opened TikTok again.",
  "The grind doesn't care about your feelings and neither do I.",
  "Your ancestors survived plagues for you to alt-tab to Reddit?",
  "Focus so hard your WiFi gets scared.",
  "This session is sponsored by: not being a disappointment.",
  "Your distractions can't hurt you here. This is a safe space. For work.",
  "Plot twist: you actually finish something today.",
  // Chaotic encouragement
  "The intrusive thoughts said open Twitter. We said no.",
  "Be the unhinged productivity goblin you were born to be.",
  "Your attention span said it's leaving. Force it to stay.",
  "One does not simply stop doom scrolling. Unless...?",
  "Your brain wants dopamine. Give it the good kind. Work dopamine.",
  "Somewhere, a very productive person is sleeping peacefully. That can be you. After this.",
  "The LinkedIn grindset people are shaking rn.",
  "You're either locking in or logging off. Choose wisely.",
  "This timer is the only parasocial relationship you need right now.",
  "Normalize finishing things before the deadline hits different.",
  // Absurdist motivation
  "Your keyboard is your weapon. Your chair is your throne. This is war.",
  "Deep work is just regular work in its villain era.",
  "The void stares back. The void respects the grind though.",
  "Manifesting that you don't tab out for the next 5 minutes.",
  "Touch grass later. Touch keyboard now.",
  "POV: you're not a chronic procrastinator anymore.",
  "The anxiety can wait. It has nowhere to be.",
  "Treating this deadline like it personally wronged me.",
  "Your future self just sent a thank you note from the timeline where you finished this.",
  "Somewhere an ADHD goblin is screaming. Let it scream. Focus.",
  // Slightly threatening positivity
  "You can do this or I can judge you silently. Your choice.",
  "The focus police are watching. They're proud of you though.",
  "Break the timer. I dare you. (Don't actually.)",
  "This message will self-destruct if you alt-tab.",
  "Your potential is being held hostage by YouTube Shorts. Free it.",
  "The only acceptable tab switch is to Google something for work. I'll know.",
  "Your willpower called. It said stop being mid.",
  "Either you run the day or the day runs you into the ground.",
  "This is your sign to not check your notifications.",
  "The timer doesn't lie. The timer knows what you did."
];

// ====== MUSIC NOTES CHARACTERS ======
const noteCharacters = ['♪', '♫', '♬', '♭', '♮'];
const noteColors = [
  'rgba(255, 20, 147, 0.9)',
  'rgba(255, 140, 0, 0.9)',
  'rgba(200, 100, 255, 0.9)',
  'rgba(255, 69, 0, 0.9)',
  'rgba(255, 105, 180, 0.9)',
];

// ====== STATE ======
let timerState = {
  isRunning: false,
  isPaused: false,
  selectedMinutes: null,
  startTime: null,
  endTime: null,
  pausedTime: null,
  pausedRemaining: null,
  musicActive: false,
  nowPlaying: '',
  platform: '',
  distractionCount: 0,
  returnCount: 0,
};

let currentSession = null;

// ====== DOM ELEMENTS ======
const timerDisplay = document.getElementById('timerDisplay');
const sessionSetup = document.getElementById('sessionSetup');
const lockInBtn = document.getElementById('lockInBtn');
const pauseBtn = document.getElementById('pauseBtn');
const giveupBtn = document.getElementById('giveupBtn');
const countdownOverlay = document.getElementById('countdownOverlay');
const countdownNumber = document.getElementById('countdownNumber');
const musicModal = document.getElementById('musicModal');
const intensitySlider = document.getElementById('intensitySlider');
const intensityControl = document.getElementById('intensityControl');
const notesContainer = document.getElementById('notesContainer');
const motivationalPill = document.getElementById('motivationalPill');
const motivationalText = document.getElementById('motivationalText');
const nowPlayingLabel = document.getElementById('nowPlayingLabel');
const platformBadge = document.getElementById('platformBadge');
const nowPlayingInput = document.getElementById('nowPlayingInput');
const silenceBtn = document.getElementById('silenceBtn');
const cassetteDoor = document.getElementById('cassetteDoor');
const presetBtns = document.querySelectorAll('.preset-btn');
const customMinutesInput = document.getElementById('customMinutes');
const speakers = document.querySelectorAll('.speaker');
const distractionCounter = document.getElementById('distractionCounter');
const distractionCountEl = document.getElementById('distractionCount');
const habitGrid = document.getElementById('habitGrid');
const resetHabitBtn = document.getElementById('resetHabitBtn');
const totalSessionsEl = document.getElementById('totalSessions');
const currentStreakEl = document.getElementById('currentStreak');
const totalMinutesEl = document.getElementById('totalMinutes');
const peakHourEl = document.getElementById('peakHour');
const cleanestHourEl = document.getElementById('cleanestHour');
const distractedHourEl = document.getElementById('distractedHour');
const sessionsChart = document.getElementById('sessionsChart');
const distractionsChart = document.getElementById('distractionsChart');
const contactForm = document.getElementById('contactForm');
const contactSuccess = document.getElementById('contactSuccess');

// ====== LOCAL STORAGE KEYS ======
const STORAGE_KEYS = {
  HABIT_DATA: 'flowstate_habit_data',
  SESSIONS: 'flowstate_sessions',
  MONTH: 'flowstate_current_month',
  IS_LOGGED_IN: 'isLoggedIn',
  IS_PAID: 'isPaid'
};

// ====== AUTH STATE ======
function isLoggedIn() {
  return localStorage.getItem(STORAGE_KEYS.IS_LOGGED_IN) === 'true';
}

function isPaid() {
  return localStorage.getItem(STORAGE_KEYS.IS_PAID) === 'true';
}

function setLoggedIn(value) {
  localStorage.setItem(STORAGE_KEYS.IS_LOGGED_IN, value ? 'true' : 'false');
  updateAuthUI();
  updateGating();
}

function setPaid(value) {
  localStorage.setItem(STORAGE_KEYS.IS_PAID, value ? 'true' : 'false');
  updateAuthUI();
  updateGating();
}

// ====== AUTH UI ======
const loginBtn = document.getElementById('loginBtn');
const logoutBtn = document.getElementById('logoutBtn');
const signupBtn = document.getElementById('signupBtn');
const upgradeBtn = document.getElementById('upgradeBtn');
const mobileLoginBtn = document.getElementById('mobileLoginBtn');
const mobileLogoutBtn = document.getElementById('mobileLogoutBtn');
const mobileSignupBtn = document.getElementById('mobileSignupBtn');
const mobileUpgradeBtn = document.getElementById('mobileUpgradeBtn');
const hamburgerBtn = document.getElementById('hamburgerBtn');
const mobileMenu = document.getElementById('mobileMenu');

// Gating elements
const habitOverlay = document.getElementById('habitOverlay');
const habitGatingMessage = document.getElementById('habitGatingMessage');
const analyticsOverlay = document.getElementById('analyticsOverlay');
const analyticsGatingMessage = document.getElementById('analyticsGatingMessage');
const focusSaysOverlay = document.getElementById('focusSaysOverlay');
const focusQuotesFeed = document.getElementById('focusQuotesFeed');
const shuffleBtn = document.getElementById('shuffleBtn');

function updateAuthUI() {
  const loggedIn = isLoggedIn();
  const paid = isPaid();
  
  // Desktop buttons
  if (loginBtn) loginBtn.classList.toggle('hidden', loggedIn);
  if (signupBtn) signupBtn.classList.toggle('hidden', loggedIn);
  if (logoutBtn) logoutBtn.classList.toggle('hidden', !loggedIn);
  if (upgradeBtn) upgradeBtn.classList.toggle('hidden', paid);
  
  // Mobile buttons
  if (mobileLoginBtn) mobileLoginBtn.classList.toggle('hidden', loggedIn);
  if (mobileSignupBtn) mobileSignupBtn.classList.toggle('hidden', loggedIn);
  if (mobileLogoutBtn) mobileLogoutBtn.classList.toggle('hidden', !loggedIn);
  if (mobileUpgradeBtn) mobileUpgradeBtn.classList.toggle('hidden', paid);
}

function handleLogin() {
  setLoggedIn(true);
  closeMobileMenu();
}

function handleLogout() {
  setLoggedIn(false);
  setPaid(false);
  closeMobileMenu();
}

function handleSignup() {
  setLoggedIn(true);
  closeMobileMenu();
}

function handleUpgrade() {
  if (!isLoggedIn()) {
    alert('Please log in first to upgrade.');
    return;
  }
  setPaid(true);
  closeMobileMenu();
}

// Auth button event listeners
if (loginBtn) loginBtn.addEventListener('click', handleLogin);
if (logoutBtn) logoutBtn.addEventListener('click', handleLogout);
if (signupBtn) signupBtn.addEventListener('click', handleSignup);
if (upgradeBtn) upgradeBtn.addEventListener('click', handleUpgrade);
if (mobileLoginBtn) mobileLoginBtn.addEventListener('click', handleLogin);
if (mobileLogoutBtn) mobileLogoutBtn.addEventListener('click', handleLogout);
if (mobileSignupBtn) mobileSignupBtn.addEventListener('click', handleSignup);
if (mobileUpgradeBtn) mobileUpgradeBtn.addEventListener('click', handleUpgrade);

// ====== HAMBURGER MENU ======
function closeMobileMenu() {
  if (hamburgerBtn) hamburgerBtn.classList.remove('open');
  if (mobileMenu) mobileMenu.classList.remove('open');
}

if (hamburgerBtn) {
  hamburgerBtn.addEventListener('click', () => {
    hamburgerBtn.classList.toggle('open');
    mobileMenu.classList.toggle('open');
  });
}

// Close mobile menu when clicking nav links
document.querySelectorAll('.mobile-nav-link').forEach(link => {
  link.addEventListener('click', closeMobileMenu);
});

// ====== GATING LOGIC ======
function updateGating() {
  const loggedIn = isLoggedIn();
  const paid = isPaid();
  
  // Habit Tracker gating - overlay only when not logged in
  // When logged in but not paid, days 8-31 are locked but visible
  if (habitOverlay) {
    if (!loggedIn) {
      habitOverlay.classList.add('active');
      habitGatingMessage.textContent = 'Log in to unlock your streak.';
    } else {
      // When logged in (paid or not), hide overlay - locked days handled by CSS
      habitOverlay.classList.remove('active');
    }
  }
  
  // Peak Times gating - fully locked unless logged in AND paid
  if (analyticsOverlay) {
    if (!loggedIn) {
      analyticsOverlay.classList.add('active');
      analyticsGatingMessage.textContent = 'Locked. Log in to see your peak focus windows.';
    } else if (!paid) {
      analyticsOverlay.classList.add('active');
      analyticsGatingMessage.textContent = 'Upgrade to unlock Peak Times.';
    } else {
      analyticsOverlay.classList.remove('active');
    }
  }
  
  // What the Focus Says gating - overlay only when not logged in
  if (focusSaysOverlay) {
    if (!loggedIn) {
      focusSaysOverlay.classList.add('active');
    } else {
      focusSaysOverlay.classList.remove('active');
    }
  }
  
  // Render habit grid with gating
  renderHabitGrid();
  renderFocusQuotes();
}

// ====== WHAT THE FOCUS SAYS ======
function renderFocusQuotes() {
  if (!focusQuotesFeed) return;
  
  focusQuotesFeed.innerHTML = '';
  const loggedIn = isLoggedIn();
  const quotesToShow = loggedIn ? 6 : 3;
  
  // Shuffle and pick quotes
  const shuffled = [...motivationalMessages].sort(() => Math.random() - 0.5);
  const selected = shuffled.slice(0, quotesToShow);
  
  selected.forEach(quote => {
    const card = document.createElement('div');
    card.className = 'focus-quote-card';
    card.innerHTML = `<p class="focus-quote-text">${quote}</p>`;
    focusQuotesFeed.appendChild(card);
  });
}

if (shuffleBtn) {
  shuffleBtn.addEventListener('click', renderFocusQuotes);
}

// ====== PRESET BUTTON SELECTION ======
presetBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    presetBtns.forEach(b => b.classList.remove('selected'));
    btn.classList.add('selected');
    timerState.selectedMinutes = parseInt(btn.dataset.minutes);
    customMinutesInput.value = '';
    updateTimerDisplay();
  });
});

// ====== CUSTOM MINUTES INPUT ======
customMinutesInput.addEventListener('input', (e) => {
  const value = parseInt(e.target.value);
  if (value && value > 0 && value <= 180) {
    presetBtns.forEach(b => b.classList.remove('selected'));
    timerState.selectedMinutes = value;
    updateTimerDisplay();
  }
});

// ====== LOCK IN BUTTON ======
lockInBtn.addEventListener('click', () => {
  if (timerState.selectedMinutes) {
    startCountdown();
  }
});

// ====== PAUSE BUTTON ======
pauseBtn.addEventListener('click', () => {
  if (timerState.isRunning && !timerState.isPaused) {
    pauseTimer();
  } else if (timerState.isPaused) {
    resumeTimer();
  }
});

// ====== GIVE UP BUTTON ======
giveupBtn.addEventListener('click', () => {
  if (timerState.isRunning || timerState.isPaused) {
    if (confirm("Are you sure you want to fold? This session won't be saved.")) {
      cancelSession();
    }
  }
});

// ====== START COUNTDOWN ======
async function startCountdown() {
  sessionSetup.style.opacity = '0';
  sessionSetup.style.pointerEvents = 'none';
  countdownOverlay.classList.add('active');
  
  const countdownSequence = ['3', '2', '1', 'LOCK IN'];
  
  for (let i = 0; i < countdownSequence.length; i++) {
    countdownNumber.textContent = countdownSequence[i];
    countdownNumber.style.animation = 'none';
    void countdownNumber.offsetWidth;
    countdownNumber.style.animation = 'countdownPop 0.8s ease-out';
    await new Promise(resolve => setTimeout(resolve, 800));
  }
  
  countdownOverlay.classList.remove('active');
  cassetteDoor.classList.add('closed');
  
  await new Promise(resolve => setTimeout(resolve, 600));
  
  // Initialize session
  timerState.isRunning = true;
  timerState.startTime = Date.now();
  timerState.endTime = timerState.startTime + (timerState.selectedMinutes * 60 * 1000);
  timerState.distractionCount = 0;
  timerState.returnCount = 0;
  
  currentSession = {
    startTime: timerState.startTime,
    endTime: null,
    durationMinutes: timerState.selectedMinutes,
    platform: '',
    distractionCount: 0,
    completed: false
  };
  
  // Enable control buttons
  pauseBtn.disabled = false;
  giveupBtn.disabled = false;
  
  // Show distraction counter
  distractionCounter.classList.add('visible');
  distractionCountEl.textContent = '0';
  
  // Show music modal
  musicModal.classList.add('active');
  
  // Start timer loop
  animateTimer();
  
  // Start motivational messages
  startMotivationalLoop();
}

// ====== PAUSE TIMER ======
function pauseTimer() {
  timerState.isPaused = true;
  timerState.pausedTime = Date.now();
  timerState.pausedRemaining = timerState.endTime - timerState.pausedTime;
  pauseBtn.textContent = 'Resume';
  stopNoteEmission();
}

// ====== RESUME TIMER ======
function resumeTimer() {
  timerState.isPaused = false;
  timerState.endTime = Date.now() + timerState.pausedRemaining;
  pauseBtn.textContent = 'Hold up';
  if (timerState.musicActive) {
    startNoteEmission();
  }
  animateTimer();
}

// ====== CANCEL SESSION ======
function cancelSession() {
  timerState.isRunning = false;
  timerState.isPaused = false;
  stopNoteEmission();
  stopMotivationalLoop();
  resetUI();
}

// ====== TIMER ANIMATION LOOP ======
function animateTimer() {
  const update = () => {
    if (!timerState.isRunning || timerState.isPaused) return;
    
    const now = Date.now();
    const remaining = Math.max(0, timerState.endTime - now);
    
    const minutes = Math.floor(remaining / 60000);
    const seconds = Math.floor((remaining % 60000) / 1000);
    
    timerDisplay.textContent = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
    
    if (remaining <= 0) {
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
  
  // Save session
  currentSession.endTime = Date.now();
  currentSession.distractionCount = timerState.distractionCount;
  currentSession.completed = true;
  saveSession(currentSession);
  
  // Update habit grid
  markTodayComplete();
  
  // Show completion
  countdownOverlay.classList.add('active');
  countdownNumber.textContent = '✓';
  countdownNumber.style.fontSize = '6rem';
  
  stopNoteEmission();
  stopMotivationalLoop();
  
  setTimeout(() => {
    countdownOverlay.classList.remove('active');
    countdownNumber.style.fontSize = '';
    resetUI();
    updateAnalytics();
  }, 2000);
}

// ====== RESET UI ======
function resetUI() {
  timerState = {
    isRunning: false,
    isPaused: false,
    selectedMinutes: 25,
    startTime: null,
    endTime: null,
    pausedTime: null,
    pausedRemaining: null,
    musicActive: false,
    nowPlaying: '',
    platform: '',
    distractionCount: 0,
    returnCount: 0,
  };
  
  currentSession = null;
  
  sessionSetup.style.opacity = '1';
  sessionSetup.style.pointerEvents = 'auto';
  cassetteDoor.classList.remove('closed');
  timerDisplay.textContent = '25:00';
  nowPlayingLabel.textContent = '';
  platformBadge.textContent = '';
  platformBadge.classList.remove('visible');
  presetBtns.forEach(b => b.classList.remove('selected'));
  presetBtns[0].classList.add('selected');
  pauseBtn.disabled = true;
  giveupBtn.disabled = true;
  pauseBtn.textContent = 'Hold up';
  distractionCounter.classList.remove('visible');
  speakers.forEach(s => s.classList.remove('active'));
  intensityControl.classList.remove('active');
}

// ====== UPDATE TIMER DISPLAY ======
function updateTimerDisplay() {
  if (!timerState.isRunning && timerState.selectedMinutes) {
    timerDisplay.textContent = `${String(timerState.selectedMinutes).padStart(2, '0')}:00`;
  }
}

// ====== MUSIC SELECTION ======
silenceBtn.addEventListener('click', () => {
  timerState.musicActive = false;
  timerState.platform = 'silence';
  timerState.nowPlaying = 'Raw focus';
  currentSession.platform = 'silence';
  nowPlayingLabel.textContent = 'Raw focus';
  platformBadge.classList.remove('visible');
  musicModal.classList.remove('active');
  speakers.forEach(s => s.classList.remove('active'));
  intensityControl.classList.remove('active');
});

document.querySelectorAll('.spotify-btn, .apple-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const platform = btn.classList.contains('spotify-btn') ? 'spotify' : 'apple';
    timerState.musicActive = true;
    timerState.platform = platform;
    currentSession.platform = platform;
    
    const userInput = nowPlayingInput.value.trim();
    timerState.nowPlaying = userInput || (platform === 'spotify' ? 'Spotify' : 'Apple Music');
    nowPlayingLabel.textContent = timerState.nowPlaying;
    
    platformBadge.textContent = platform === 'spotify' ? 'Spotify' : 'Apple';
    platformBadge.classList.add('visible');
    
    musicModal.classList.remove('active');
    speakers.forEach(s => s.classList.add('active'));
    intensityControl.classList.add('active');
    startNoteEmission();
  });
});

nowPlayingInput.addEventListener('keypress', (e) => {
  if (e.key === 'Enter' && nowPlayingInput.value.trim()) {
    timerState.musicActive = true;
    timerState.platform = 'custom';
    timerState.nowPlaying = nowPlayingInput.value.trim();
    currentSession.platform = 'custom';
    nowPlayingLabel.textContent = timerState.nowPlaying;
    platformBadge.classList.remove('visible');
    musicModal.classList.remove('active');
    speakers.forEach(s => s.classList.add('active'));
    intensityControl.classList.add('active');
    startNoteEmission();
  }
});

// ====== MUSIC NOTE EMISSION ======
let noteEmissionInterval = null;

function startNoteEmission() {
  if (noteEmissionInterval) clearInterval(noteEmissionInterval);
  
  const speakerLeft = document.querySelector('.speaker-left');
  const speakerRight = document.querySelector('.speaker-right');
  
  const emitFromSpeaker = (speaker) => {
    const intensity = parseInt(intensitySlider.value) / 100;
    if (Math.random() > (1 - intensity * 0.7)) {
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
  }, 60);
}

function stopNoteEmission() {
  if (noteEmissionInterval) {
    clearInterval(noteEmissionInterval);
    noteEmissionInterval = null;
  }
  notesContainer.innerHTML = '';
}

// ====== MOTIVATIONAL MESSAGES ======
let motivationalTimeout = null;

function startMotivationalLoop() {
  const showMessage = () => {
    if (!timerState.isRunning) return;
    
    const message = motivationalMessages[Math.floor(Math.random() * motivationalMessages.length)];
    motivationalText.textContent = message;
    motivationalPill.classList.remove('visible');
    void motivationalPill.offsetWidth;
    motivationalPill.classList.add('visible');
    
    setTimeout(() => {
      motivationalPill.classList.remove('visible');
    }, 4000);
    
    // Next message in 4-6 minutes
    const nextInterval = (4 + Math.random() * 2) * 60 * 1000;
    motivationalTimeout = setTimeout(showMessage, nextInterval);
  };
  
  // First message after 1 minute
  motivationalTimeout = setTimeout(showMessage, 60000);
}

function stopMotivationalLoop() {
  if (motivationalTimeout) {
    clearTimeout(motivationalTimeout);
    motivationalTimeout = null;
  }
  motivationalPill.classList.remove('visible');
}

// ====== DISTRACTION TRACKING ======
document.addEventListener('visibilitychange', () => {
  if (!timerState.isRunning || timerState.isPaused) return;
  
  if (document.hidden) {
    timerState.distractionCount++;
    distractionCountEl.textContent = timerState.distractionCount;
  } else {
    timerState.returnCount++;
  }
});

// ====== SESSION STORAGE ======
function saveSession(session) {
  const sessions = getSessions();
  sessions.push(session);
  localStorage.setItem(STORAGE_KEYS.SESSIONS, JSON.stringify(sessions));
}

function getSessions() {
  try {
    const data = localStorage.getItem(STORAGE_KEYS.SESSIONS);
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
}

// ====== HABIT GRID ======
function getHabitData() {
  try {
    const data = localStorage.getItem(STORAGE_KEYS.HABIT_DATA);
    const month = localStorage.getItem(STORAGE_KEYS.MONTH);
    const currentMonth = new Date().getMonth();
    
    if (month !== null && parseInt(month) !== currentMonth) {
      // New month, reset data
      localStorage.removeItem(STORAGE_KEYS.HABIT_DATA);
      localStorage.setItem(STORAGE_KEYS.MONTH, currentMonth.toString());
      return {};
    }
    
    localStorage.setItem(STORAGE_KEYS.MONTH, currentMonth.toString());
    return data ? JSON.parse(data) : {};
  } catch {
    return {};
  }
}

function saveHabitData(data) {
  localStorage.setItem(STORAGE_KEYS.HABIT_DATA, JSON.stringify(data));
}

function markTodayComplete() {
  const today = new Date().getDate();
  const habitData = getHabitData();
  habitData[today] = (habitData[today] || 0) + 1;
  saveHabitData(habitData);
  renderHabitGrid();
}

function renderHabitGrid() {
  if (!habitGrid) return;
  
  habitGrid.innerHTML = '';
  const habitData = getHabitData();
  const today = new Date().getDate();
  const loggedIn = isLoggedIn();
  const paid = isPaid();
  
  // Determine visible days based on auth state
  let visibleDays = 31;
  if (!loggedIn) {
    visibleDays = 1;
  } else if (!paid) {
    visibleDays = 7;
  }
  
  for (let day = 1; day <= 31; day++) {
    const dayEl = document.createElement('div');
    dayEl.className = 'habit-day';
    dayEl.textContent = day;
    
    // Apply locked state for days beyond visible limit
    if (day > visibleDays) {
      dayEl.classList.add('locked');
    }
    
    const count = habitData[day] || 0;
    if (count > 0 && day <= visibleDays) {
      dayEl.classList.add('completed');
      if (count >= 3) {
        dayEl.classList.add('intensity-3');
      } else if (count >= 2) {
        dayEl.classList.add('intensity-2');
      }
      
      if (count > 1) {
        const badge = document.createElement('span');
        badge.className = 'session-badge';
        badge.textContent = count;
        dayEl.appendChild(badge);
      }
    }
    
    if (day === today && day <= visibleDays) {
      dayEl.style.border = '2px solid rgba(255, 140, 0, 0.6)';
    }
    
    habitGrid.appendChild(dayEl);
  }
  
  updateHabitStats();
}

function updateHabitStats() {
  const sessions = getSessions();
  const habitData = getHabitData();
  
  // Total sessions
  totalSessionsEl.textContent = sessions.length;
  
  // Total minutes
  const totalMins = sessions.reduce((acc, s) => acc + (s.durationMinutes || 0), 0);
  totalMinutesEl.textContent = totalMins;
  
  // Current streak
  let streak = 0;
  const today = new Date().getDate();
  for (let day = today; day >= 1; day--) {
    if (habitData[day] && habitData[day] > 0) {
      streak++;
    } else {
      break;
    }
  }
  currentStreakEl.textContent = streak;
}

// ====== RESET HABIT ======
resetHabitBtn.addEventListener('click', () => {
  if (confirm('Reset the habit grid for this month? This cannot be undone.')) {
    localStorage.removeItem(STORAGE_KEYS.HABIT_DATA);
    renderHabitGrid();
  }
});

// ====== ANALYTICS ======
function updateAnalytics() {
  const sessions = getSessions();
  
  if (sessions.length === 0) {
    peakHourEl.textContent = '—';
    cleanestHourEl.textContent = '—';
    distractedHourEl.textContent = '—';
    renderEmptyCharts();
    return;
  }
  
  // Group sessions by hour
  const hourData = {};
  for (let h = 0; h < 24; h++) {
    hourData[h] = { count: 0, totalDistractions: 0 };
  }
  
  sessions.forEach(session => {
    const hour = new Date(session.startTime).getHours();
    hourData[hour].count++;
    hourData[hour].totalDistractions += session.distractionCount || 0;
  });
  
  // Find peak hour (most sessions)
  let peakHour = 0;
  let maxSessions = 0;
  for (let h = 0; h < 24; h++) {
    if (hourData[h].count > maxSessions) {
      maxSessions = hourData[h].count;
      peakHour = h;
    }
  }
  peakHourEl.textContent = formatHour(peakHour);
  
  // Find cleanest hour (lowest avg distractions with at least 1 session)
  let cleanestHour = null;
  let minAvgDistractions = Infinity;
  for (let h = 0; h < 24; h++) {
    if (hourData[h].count > 0) {
      const avg = hourData[h].totalDistractions / hourData[h].count;
      if (avg < minAvgDistractions) {
        minAvgDistractions = avg;
        cleanestHour = h;
      }
    }
  }
  cleanestHourEl.textContent = cleanestHour !== null ? formatHour(cleanestHour) : '—';
  
  // Find most distracted hour
  let distractedHour = null;
  let maxAvgDistractions = -1;
  for (let h = 0; h < 24; h++) {
    if (hourData[h].count > 0) {
      const avg = hourData[h].totalDistractions / hourData[h].count;
      if (avg > maxAvgDistractions) {
        maxAvgDistractions = avg;
        distractedHour = h;
      }
    }
  }
  distractedHourEl.textContent = distractedHour !== null ? formatHour(distractedHour) : '—';
  
  // Render charts
  renderSessionsChart(hourData);
  renderDistractionsChart(hourData);
}

function formatHour(hour) {
  if (hour === 0) return '12 AM';
  if (hour === 12) return '12 PM';
  if (hour < 12) return `${hour} AM`;
  return `${hour - 12} PM`;
}

function renderSessionsChart(hourData) {
  sessionsChart.innerHTML = '';
  
  let maxCount = 0;
  for (let h = 0; h < 24; h++) {
    if (hourData[h].count > maxCount) maxCount = hourData[h].count;
  }
  
  for (let h = 0; h < 24; h++) {
    const bar = document.createElement('div');
    bar.className = 'bar';
    const height = maxCount > 0 ? (hourData[h].count / maxCount) * 100 : 0;
    bar.style.height = `${Math.max(height, 3)}%`;
    
    if (h % 4 === 0) {
      const label = document.createElement('span');
      label.className = 'bar-label';
      label.textContent = formatHourShort(h);
      bar.appendChild(label);
    }
    
    if (hourData[h].count > 0) {
      const value = document.createElement('span');
      value.className = 'bar-value';
      value.textContent = hourData[h].count;
      bar.appendChild(value);
    }
    
    sessionsChart.appendChild(bar);
  }
}

function renderDistractionsChart(hourData) {
  distractionsChart.innerHTML = '';
  
  let maxAvg = 0;
  for (let h = 0; h < 24; h++) {
    if (hourData[h].count > 0) {
      const avg = hourData[h].totalDistractions / hourData[h].count;
      if (avg > maxAvg) maxAvg = avg;
    }
  }
  
  for (let h = 0; h < 24; h++) {
    const bar = document.createElement('div');
    bar.className = 'bar';
    
    if (hourData[h].count > 0) {
      const avg = hourData[h].totalDistractions / hourData[h].count;
      const height = maxAvg > 0 ? (avg / maxAvg) * 100 : 0;
      bar.style.height = `${Math.max(height, 3)}%`;
      bar.style.background = 'linear-gradient(180deg, rgba(255, 100, 100, 0.8) 0%, rgba(200, 100, 255, 0.6) 100%)';
    } else {
      bar.style.height = '3%';
      bar.style.opacity = '0.3';
    }
    
    if (h % 4 === 0) {
      const label = document.createElement('span');
      label.className = 'bar-label';
      label.textContent = formatHourShort(h);
      bar.appendChild(label);
    }
    
    distractionsChart.appendChild(bar);
  }
}

function renderEmptyCharts() {
  sessionsChart.innerHTML = '';
  distractionsChart.innerHTML = '';
  
  for (let h = 0; h < 24; h++) {
    const bar1 = document.createElement('div');
    bar1.className = 'bar';
    bar1.style.height = '3%';
    bar1.style.opacity = '0.3';
    if (h % 4 === 0) {
      const label = document.createElement('span');
      label.className = 'bar-label';
      label.textContent = formatHourShort(h);
      bar1.appendChild(label);
    }
    sessionsChart.appendChild(bar1);
    
    const bar2 = bar1.cloneNode(true);
    distractionsChart.appendChild(bar2);
  }
}

function formatHourShort(hour) {
  if (hour === 0) return '12a';
  if (hour === 12) return '12p';
  if (hour < 12) return `${hour}a`;
  return `${hour - 12}p`;
}

// ====== CONTACT FORM ======
contactForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const email = document.getElementById('contactEmail');
  const message = document.getElementById('contactMessage');
  
  // Fake submit
  contactSuccess.classList.add('visible');
  email.value = '';
  message.value = '';
  
  setTimeout(() => {
    contactSuccess.classList.remove('visible');
  }, 3000);
});

// ====== INITIALIZE ======
function init() {
  timerState.selectedMinutes = 25;
  if (presetBtns[0]) presetBtns[0].classList.add('selected');
  if (timerDisplay) timerDisplay.textContent = '25:00';
  
  // Inject blob gradients
  injectBlobGradients();
  
  // Initialize auth UI and gating
  updateAuthUI();
  updateGating();
  
  // Render habit grid
  renderHabitGrid();
  
  // Update analytics
  updateAnalytics();
  
  // Render focus quotes
  renderFocusQuotes();
}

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

// Start app
document.addEventListener('DOMContentLoaded', init);

// Timer accuracy on visibility change
document.addEventListener('visibilitychange', () => {
  if (!document.hidden && timerState.isRunning && !timerState.isPaused) {
    animateTimer();
  }
});
