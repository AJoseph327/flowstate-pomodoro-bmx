// ====== MOTIVATIONAL MESSAGES (40 lines) ======
const motivationalMessages = [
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
const noteCharacters = ['m', 'n', 'o', 'p', 'q'];
const noteColors = [
  'rgba(255, 20, 147, 0.9)',
  'rgba(255, 140, 0, 0.9)',
  'rgba(200, 100, 255, 0.9)',
  'rgba(255, 69, 0, 0.9)',
  'rgba(255, 105, 180, 0.9)',
];

// ====== STORAGE KEYS ======
const STORAGE_KEYS = {
  HABIT_DATA: 'flowstate_habit_data',
  SESSIONS: 'flowstate_sessions',
  MONTH: 'flowstate_current_month',
  IS_LOGGED_IN: 'isLoggedIn',
  PLAN: 'plan',
  USER: 'user'
};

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

// ====== AUTH FUNCTIONS ======
function isLoggedIn() {
  return localStorage.getItem(STORAGE_KEYS.IS_LOGGED_IN) === 'true';
}

function getPlan() {
  return localStorage.getItem(STORAGE_KEYS.PLAN) || 'free';
}

function getUser() {
  const userStr = localStorage.getItem(STORAGE_KEYS.USER);
  return userStr ? JSON.parse(userStr) : null;
}

function setLoggedIn(value) {
  localStorage.setItem(STORAGE_KEYS.IS_LOGGED_IN, value ? 'true' : 'false');
}

function setPlan(plan) {
  localStorage.setItem(STORAGE_KEYS.PLAN, plan);
}

function setUser(user) {
  localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(user));
}

function logout() {
  setLoggedIn(false);
  updateAuthUI();
  updateGating();
  updatePricingButtons();
  navigateTo('/home');
  closeMobileMenu();
}

// ====== ROUTING ======
function navigateTo(route) {
  window.location.hash = route;
}

function handleRoute() {
  const hash = window.location.hash || '#/home';
  const route = hash.replace('#', '');
  
  // Hide all pages
  document.querySelectorAll('.page').forEach(page => {
    page.classList.add('hidden');
  });
  
  // Show the correct page
  let pageId;
  switch(route) {
    case '/signup':
      pageId = 'page-signup';
      break;
    case '/login':
      pageId = 'page-login';
      break;
    case '/pricing':
      pageId = 'page-pricing';
      break;
    case '/home':
    default:
      pageId = 'page-home';
      break;
  }
  
  const page = document.getElementById(pageId);
  if (page) {
    page.classList.remove('hidden');
  }
  
  closeMobileMenu();
}

window.addEventListener('hashchange', handleRoute);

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

// Auth elements
const loginBtn = document.getElementById('loginBtn');
const logoutBtn = document.getElementById('logoutBtn');
const signupBtn = document.getElementById('signupBtn');
const upgradeBtn = document.getElementById('upgradeBtn');
const accountBtn = document.getElementById('accountBtn');
const mobileLoginBtn = document.getElementById('mobileLoginBtn');
const mobileLogoutBtn = document.getElementById('mobileLogoutBtn');
const mobileSignupBtn = document.getElementById('mobileSignupBtn');
const mobileUpgradeBtn = document.getElementById('mobileUpgradeBtn');
const mobileAccountBtn = document.getElementById('mobileAccountBtn');
const hamburgerBtn = document.getElementById('hamburgerBtn');
const mobileMenu = document.getElementById('mobileMenu');

// Gating elements
const habitOverlay = document.getElementById('habitOverlay');
const habitGatingMessage = document.getElementById('habitGatingMessage');
const analyticsOverlay = document.getElementById('analyticsOverlay');
const analyticsGatingMessage = document.getElementById('analyticsGatingMessage');
const focusSaysOverlay = document.getElementById('focusSaysOverlay');
const focusGatingMessage = document.getElementById('focusGatingMessage');
const focusQuotesFeed = document.getElementById('focusQuotesFeed');
const shuffleBtn = document.getElementById('shuffleBtn');
const newsletterSection = document.getElementById('newsletterSection');
const newsletterForm = document.getElementById('newsletterForm');
const newsletterSuccess = document.getElementById('newsletterSuccess');

// Auth form elements
const signupForm = document.getElementById('signupForm');
const loginForm = document.getElementById('loginForm');

// Pricing buttons
const pricingFreeBtn = document.getElementById('pricingFreeBtn');
const pricingMonthlyBtn = document.getElementById('pricingMonthlyBtn');
const pricingYearlyBtn = document.getElementById('pricingYearlyBtn');

// ====== AUTH UI ======
function updateAuthUI() {
  const loggedIn = isLoggedIn();
  const plan = getPlan();
  const isPaidPlan = plan === 'monthly' || plan === 'yearly';
  
  // Desktop buttons
  if (loginBtn) loginBtn.classList.toggle('hidden', loggedIn);
  if (signupBtn) signupBtn.classList.toggle('hidden', loggedIn);
  if (logoutBtn) logoutBtn.classList.toggle('hidden', !loggedIn);
  if (accountBtn) accountBtn.classList.toggle('hidden', !loggedIn);
  if (upgradeBtn) upgradeBtn.classList.toggle('hidden', !loggedIn || isPaidPlan);
  
  // Mobile buttons
  if (mobileLoginBtn) mobileLoginBtn.classList.toggle('hidden', loggedIn);
  if (mobileSignupBtn) mobileSignupBtn.classList.toggle('hidden', loggedIn);
  if (mobileLogoutBtn) mobileLogoutBtn.classList.toggle('hidden', !loggedIn);
  if (mobileAccountBtn) mobileAccountBtn.classList.toggle('hidden', !loggedIn);
  if (mobileUpgradeBtn) mobileUpgradeBtn.classList.toggle('hidden', !loggedIn || isPaidPlan);
  
  // Newsletter section (only for logged in paid users)
  if (newsletterSection) {
    newsletterSection.classList.toggle('hidden', !loggedIn || !isPaidPlan);
  }
}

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

// Auth button event listeners
if (logoutBtn) logoutBtn.addEventListener('click', logout);
if (mobileLogoutBtn) mobileLogoutBtn.addEventListener('click', logout);

// ====== GATING LOGIC ======
function updateGating() {
  const loggedIn = isLoggedIn();
  const plan = getPlan();
  const isPaidPlan = plan === 'monthly' || plan === 'yearly';
  
  // Habit Tracker gating
  // - Not logged in OR free plan: show only Day 1, lock overlay active
  // - Paid plan: show all 31 days, no overlay
  if (habitOverlay) {
    if (!loggedIn || plan === 'free') {
      habitOverlay.classList.add('active');
      if (!loggedIn) {
        habitGatingMessage.textContent = 'Log in to unlock your streak.';
      } else {
        habitGatingMessage.textContent = 'Upgrade to unlock all 31 days.';
      }
    } else {
      habitOverlay.classList.remove('active');
    }
  }
  
  // Peak Times gating - locked unless paid
  if (analyticsOverlay) {
    if (!loggedIn) {
      analyticsOverlay.classList.add('active');
      analyticsGatingMessage.textContent = 'Log in to see Peak Times.';
    } else if (!isPaidPlan) {
      analyticsOverlay.classList.add('active');
      analyticsGatingMessage.textContent = 'Upgrade to unlock Peak Times.';
    } else {
      analyticsOverlay.classList.remove('active');
    }
  }
  
  // What the Focus Says gating
  // - Not logged in: 3 quotes + overlay
  // - Logged in + free: 5 quotes + overlay
  // - Paid: all quotes, no overlay
  if (focusSaysOverlay) {
    if (!loggedIn) {
      focusSaysOverlay.classList.add('active');
      if (focusGatingMessage) focusGatingMessage.textContent = 'Log in to unlock more wisdom.';
    } else if (!isPaidPlan) {
      focusSaysOverlay.classList.add('active');
      if (focusGatingMessage) focusGatingMessage.textContent = 'Upgrade for unlimited focus wisdom.';
    } else {
      focusSaysOverlay.classList.remove('active');
    }
  }
  
  renderHabitGrid();
  renderFocusQuotes();
}

// ====== WHAT THE FOCUS SAYS ======
function renderFocusQuotes() {
  if (!focusQuotesFeed) return;
  
  focusQuotesFeed.innerHTML = '';
  const loggedIn = isLoggedIn();
  const plan = getPlan();
  const isPaidPlan = plan === 'monthly' || plan === 'yearly';
  
  let quotesToShow = 3;
  if (loggedIn && !isPaidPlan) {
    quotesToShow = 5;
  } else if (isPaidPlan) {
    quotesToShow = 10;
  }
  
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

// ====== SIGNUP FORM ======
if (signupForm) {
  signupForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const firstName = document.getElementById('signupFirstName').value;
    const lastName = document.getElementById('signupLastName').value;
    const email = document.getElementById('signupEmail').value;
    
    const user = { firstName, lastName, email };
    setUser(user);
    setLoggedIn(true);
    setPlan('free');
    
    updateAuthUI();
    updateGating();
    updatePricingButtons();
    navigateTo('/home');
  });
}

// ====== LOGIN FORM ======
if (loginForm) {
  loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = document.getElementById('loginEmail').value;
    
    const existingUser = getUser();
    if (existingUser && existingUser.email === email) {
      // Existing user
      setLoggedIn(true);
    } else {
      // Create lightweight user
      const user = { email };
      setUser(user);
      setLoggedIn(true);
      if (!getPlan() || getPlan() === '') {
        setPlan('free');
      }
    }
    
    updateAuthUI();
    updateGating();
    updatePricingButtons();
    navigateTo('/home');
  });
}

// ====== PRICING BUTTONS ======
function updatePricingButtons() {
  const loggedIn = isLoggedIn();
  const plan = getPlan();
  
  // Free button
  if (pricingFreeBtn) {
    if (plan === 'free' || !loggedIn) {
      pricingFreeBtn.textContent = 'Current plan';
      pricingFreeBtn.classList.add('current');
      pricingFreeBtn.classList.remove('primary');
    } else {
      pricingFreeBtn.textContent = 'Switch to Free';
      pricingFreeBtn.classList.remove('current');
    }
  }
  
  // Monthly button
  if (pricingMonthlyBtn) {
    if (!loggedIn) {
      pricingMonthlyBtn.textContent = 'Log in to upgrade';
      pricingMonthlyBtn.classList.remove('current');
    } else if (plan === 'monthly') {
      pricingMonthlyBtn.textContent = 'Current plan';
      pricingMonthlyBtn.classList.add('current');
      pricingMonthlyBtn.classList.remove('primary');
    } else {
      pricingMonthlyBtn.textContent = 'Upgrade to Monthly';
      pricingMonthlyBtn.classList.remove('current');
      pricingMonthlyBtn.classList.add('primary');
    }
  }
  
  // Yearly button
  if (pricingYearlyBtn) {
    if (!loggedIn) {
      pricingYearlyBtn.textContent = 'Log in to upgrade';
      pricingYearlyBtn.classList.remove('current');
    } else if (plan === 'yearly') {
      pricingYearlyBtn.textContent = 'Current plan';
      pricingYearlyBtn.classList.add('current');
    } else {
      pricingYearlyBtn.textContent = 'Upgrade to Yearly';
      pricingYearlyBtn.classList.remove('current');
    }
  }
}

if (pricingFreeBtn) {
  pricingFreeBtn.addEventListener('click', () => {
    if (isLoggedIn() && getPlan() !== 'free') {
      setPlan('free');
      updateAuthUI();
      updateGating();
      updatePricingButtons();
    }
  });
}

if (pricingMonthlyBtn) {
  pricingMonthlyBtn.addEventListener('click', () => {
    if (!isLoggedIn()) {
      navigateTo('/login');
    } else if (getPlan() !== 'monthly') {
      setPlan('monthly');
      updateAuthUI();
      updateGating();
      updatePricingButtons();
    }
  });
}

if (pricingYearlyBtn) {
  pricingYearlyBtn.addEventListener('click', () => {
    if (!isLoggedIn()) {
      navigateTo('/login');
    } else if (getPlan() !== 'yearly') {
      setPlan('yearly');
      updateAuthUI();
      updateGating();
      updatePricingButtons();
    }
  });
}

// ====== NEWSLETTER FORM ======
if (newsletterForm) {
  newsletterForm.addEventListener('submit', (e) => {
    e.preventDefault();
    if (newsletterSuccess) {
      newsletterSuccess.classList.remove('hidden');
    }
    newsletterForm.reset();
  });
}

// ====== PRESET BUTTON SELECTION ======
presetBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    presetBtns.forEach(b => b.classList.remove('selected'));
    btn.classList.add('selected');
    timerState.selectedMinutes = parseInt(btn.dataset.minutes);
    if (customMinutesInput) customMinutesInput.value = '';
    updateTimerDisplay();
  });
});

// Custom minutes input
if (customMinutesInput) {
  customMinutesInput.addEventListener('input', () => {
    presetBtns.forEach(b => b.classList.remove('selected'));
    const val = parseInt(customMinutesInput.value);
    if (val && val > 0 && val <= 180) {
      timerState.selectedMinutes = val;
      updateTimerDisplay();
    }
  });
}

// ====== TIMER FUNCTIONS ======
function updateTimerDisplay() {
  if (!timerDisplay) return;
  if (timerState.selectedMinutes) {
    const mins = Math.floor(timerState.selectedMinutes);
    timerDisplay.textContent = `${mins.toString().padStart(2, '0')}:00`;
  }
}

function formatTime(ms) {
  const totalSeconds = Math.max(0, Math.ceil(ms / 1000));
  const mins = Math.floor(totalSeconds / 60);
  const secs = totalSeconds % 60;
  return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
}

// ====== LOCK IN FLOW ======
if (lockInBtn) {
  lockInBtn.addEventListener('click', () => {
    if (!timerState.selectedMinutes) return;
    if (musicModal) musicModal.classList.add('active');
  });
}

// Music modal buttons
document.querySelectorAll('.music-btn').forEach(btn => {
  btn.addEventListener('click', (e) => {
    if (btn.id === 'silenceBtn') {
      timerState.musicActive = false;
      timerState.platform = 'silence';
    } else if (btn.classList.contains('spotify-btn')) {
      timerState.musicActive = true;
      timerState.platform = 'spotify';
    } else if (btn.classList.contains('apple-btn')) {
      timerState.musicActive = true;
      timerState.platform = 'apple';
    }
    
    timerState.nowPlaying = nowPlayingInput ? nowPlayingInput.value : '';
    if (musicModal) musicModal.classList.remove('active');
    startCountdown();
  });
});

function startCountdown() {
  if (!countdownOverlay || !countdownNumber) return;
  
  countdownOverlay.classList.add('active');
  let count = 3;
  countdownNumber.textContent = count;
  
  const interval = setInterval(() => {
    count--;
    if (count > 0) {
      countdownNumber.textContent = count;
    } else if (count === 0) {
      countdownNumber.textContent = 'LOCK IN';
    } else {
      clearInterval(interval);
      countdownOverlay.classList.remove('active');
      startSession();
    }
  }, 800);
}

function startSession() {
  timerState.isRunning = true;
  timerState.isPaused = false;
  timerState.startTime = Date.now();
  timerState.endTime = timerState.startTime + (timerState.selectedMinutes * 60 * 1000);
  timerState.distractionCount = 0;
  timerState.returnCount = 0;
  
  currentSession = {
    startTime: timerState.startTime,
    durationMinutes: timerState.selectedMinutes,
    platform: timerState.platform,
    distractions: 0
  };
  
  // Update UI
  if (sessionSetup) sessionSetup.style.opacity = '0.5';
  if (pauseBtn) pauseBtn.disabled = false;
  if (giveupBtn) giveupBtn.disabled = false;
  if (cassetteDoor) cassetteDoor.classList.remove('closed');
  if (distractionCounter) distractionCounter.classList.add('visible');
  if (distractionCountEl) distractionCountEl.textContent = '0';
  
  // Platform badge
  if (platformBadge && timerState.platform) {
    platformBadge.textContent = timerState.platform.toUpperCase();
    platformBadge.classList.add('visible');
  }
  if (nowPlayingLabel && timerState.nowPlaying) {
    nowPlayingLabel.textContent = timerState.nowPlaying;
  }
  
  // Speaker glow
  if (timerState.musicActive) {
    speakers.forEach(s => s.classList.add('active'));
    if (intensityControl) intensityControl.classList.add('visible');
    startNoteEmission();
  }
  
  // Start timer
  requestAnimationFrame(updateTimer);
  
  // Start motivational messages
  scheduleMotivationalMessage();
}

function updateTimer() {
  if (!timerState.isRunning) return;
  
  if (timerState.isPaused) {
    requestAnimationFrame(updateTimer);
    return;
  }
  
  const now = Date.now();
  const remaining = timerState.endTime - now;
  
  if (remaining <= 0) {
    completeSession();
    return;
  }
  
  if (timerDisplay) timerDisplay.textContent = formatTime(remaining);
  requestAnimationFrame(updateTimer);
}

function completeSession() {
  timerState.isRunning = false;
  
  // Record session
  if (currentSession) {
    currentSession.endTime = Date.now();
    currentSession.distractions = timerState.distractionCount;
    saveSession(currentSession);
    recordHabitDay();
  }
  
  resetUI();
  updateHabitStats();
  updateAnalytics();
}

function resetUI() {
  timerState.isRunning = false;
  timerState.isPaused = false;
  
  if (sessionSetup) sessionSetup.style.opacity = '1';
  if (pauseBtn) {
    pauseBtn.disabled = true;
    pauseBtn.textContent = 'Hold up';
  }
  if (giveupBtn) giveupBtn.disabled = true;
  if (cassetteDoor) cassetteDoor.classList.add('closed');
  if (distractionCounter) distractionCounter.classList.remove('visible');
  if (platformBadge) platformBadge.classList.remove('visible');
  if (nowPlayingLabel) nowPlayingLabel.textContent = '';
  if (intensityControl) intensityControl.classList.remove('visible');
  
  speakers.forEach(s => s.classList.remove('active'));
  stopNoteEmission();
  
  updateTimerDisplay();
}

// Pause button
if (pauseBtn) {
  pauseBtn.addEventListener('click', () => {
    if (!timerState.isRunning) return;
    
    if (timerState.isPaused) {
      // Resume
      const pausedDuration = Date.now() - timerState.pausedTime;
      timerState.endTime += pausedDuration;
      timerState.isPaused = false;
      pauseBtn.textContent = 'Hold up';
    } else {
      // Pause
      timerState.isPaused = true;
      timerState.pausedTime = Date.now();
      pauseBtn.textContent = 'Resume';
    }
  });
}

// Give up button
if (giveupBtn) {
  giveupBtn.addEventListener('click', () => {
    if (!timerState.isRunning) return;
    resetUI();
  });
}

// ====== DISTRACTION TRACKING ======
document.addEventListener('visibilitychange', () => {
  if (!timerState.isRunning) return;
  
  if (document.hidden) {
    timerState.distractionCount++;
    if (distractionCountEl) distractionCountEl.textContent = timerState.distractionCount;
  }
});

// ====== NOTE EMISSION ======
let noteInterval = null;

function startNoteEmission() {
  const intensity = intensitySlider ? parseInt(intensitySlider.value) : 50;
  const baseInterval = 2000;
  const interval = baseInterval - (intensity * 15);
  
  noteInterval = setInterval(() => {
    emitNote('left');
    setTimeout(() => emitNote('right'), 200);
  }, Math.max(interval, 300));
}

function stopNoteEmission() {
  if (noteInterval) {
    clearInterval(noteInterval);
    noteInterval = null;
  }
}

function emitNote(side) {
  if (!notesContainer) return;
  
  const note = document.createElement('span');
  note.className = 'music-note';
  note.textContent = noteCharacters[Math.floor(Math.random() * noteCharacters.length)];
  note.style.color = noteColors[Math.floor(Math.random() * noteColors.length)];
  note.style.left = side === 'left' ? '20%' : '80%';
  note.style.bottom = '40%';
  
  notesContainer.appendChild(note);
  
  setTimeout(() => note.remove(), 3000);
}

if (intensitySlider) {
  intensitySlider.addEventListener('input', () => {
    if (timerState.isRunning && timerState.musicActive) {
      stopNoteEmission();
      startNoteEmission();
    }
  });
}

// ====== MOTIVATIONAL MESSAGES ======
let motivationalTimeout = null;

function scheduleMotivationalMessage() {
  if (!timerState.isRunning) return;
  
  const delay = (4 + Math.random() * 2) * 60 * 1000; // 4-6 minutes
  motivationalTimeout = setTimeout(() => {
    showMotivationalMessage();
    scheduleMotivationalMessage();
  }, delay);
}

function showMotivationalMessage() {
  if (!motivationalPill || !motivationalText) return;
  
  const msg = motivationalMessages[Math.floor(Math.random() * motivationalMessages.length)];
  motivationalText.textContent = msg;
  motivationalPill.classList.add('visible');
  
  setTimeout(() => {
    motivationalPill.classList.remove('visible');
  }, 6000);
}

// ====== STORAGE FUNCTIONS ======
function getSessions() {
  const sessionsStr = localStorage.getItem(STORAGE_KEYS.SESSIONS);
  return sessionsStr ? JSON.parse(sessionsStr) : [];
}

function saveSession(session) {
  const sessions = getSessions();
  sessions.push(session);
  localStorage.setItem(STORAGE_KEYS.SESSIONS, JSON.stringify(sessions));
}

function getHabitData() {
  const currentMonth = new Date().getMonth();
  const savedMonth = localStorage.getItem(STORAGE_KEYS.MONTH);
  
  if (savedMonth !== currentMonth.toString()) {
    localStorage.setItem(STORAGE_KEYS.MONTH, currentMonth.toString());
    localStorage.setItem(STORAGE_KEYS.HABIT_DATA, JSON.stringify({}));
    return {};
  }
  
  const habitStr = localStorage.getItem(STORAGE_KEYS.HABIT_DATA);
  return habitStr ? JSON.parse(habitStr) : {};
}

function saveHabitData(data) {
  localStorage.setItem(STORAGE_KEYS.HABIT_DATA, JSON.stringify(data));
}

function recordHabitDay() {
  const today = new Date().getDate();
  const habitData = getHabitData();
  habitData[today] = (habitData[today] || 0) + 1;
  saveHabitData(habitData);
  renderHabitGrid();
}

// ====== HABIT GRID ======
function renderHabitGrid() {
  if (!habitGrid) return;
  
  habitGrid.innerHTML = '';
  const habitData = getHabitData();
  const today = new Date().getDate();
  const loggedIn = isLoggedIn();
  const plan = getPlan();
  const isPaidPlan = plan === 'monthly' || plan === 'yearly';
  
  // Only Day 1 is visible if not logged in or free plan
  let visibleDays = 1;
  if (loggedIn && isPaidPlan) {
    visibleDays = 31;
  }
  
  for (let day = 1; day <= 31; day++) {
    const dayEl = document.createElement('div');
    dayEl.className = 'habit-day';
    dayEl.textContent = day;
    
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
  if (totalSessionsEl) totalSessionsEl.textContent = sessions.length;
  
  // Total minutes
  const totalMins = sessions.reduce((sum, s) => sum + (s.durationMinutes || 0), 0);
  if (totalMinutesEl) totalMinutesEl.textContent = totalMins;
  
  // Streak
  let streak = 0;
  const today = new Date().getDate();
  for (let d = today; d >= 1; d--) {
    if (habitData[d] && habitData[d] > 0) {
      streak++;
    } else {
      break;
    }
  }
  if (currentStreakEl) currentStreakEl.textContent = streak;
}

// Reset habit button
if (resetHabitBtn) {
  resetHabitBtn.addEventListener('click', () => {
    if (confirm('Reset all habit data for this month?')) {
      localStorage.setItem(STORAGE_KEYS.HABIT_DATA, JSON.stringify({}));
      renderHabitGrid();
    }
  });
}

// ====== ANALYTICS ======
function updateAnalytics() {
  const sessions = getSessions();
  
  // Sessions by hour
  const hourCounts = {};
  const hourDistractions = {};
  
  sessions.forEach(s => {
    const hour = new Date(s.startTime).getHours();
    hourCounts[hour] = (hourCounts[hour] || 0) + 1;
    hourDistractions[hour] = (hourDistractions[hour] || []);
    hourDistractions[hour].push(s.distractions || 0);
  });
  
  // Find insights
  let peakHour = null;
  let peakCount = 0;
  let cleanestHour = null;
  let lowestAvgDistraction = Infinity;
  let distractedHour = null;
  let highestAvgDistraction = 0;
  
  Object.keys(hourCounts).forEach(h => {
    const count = hourCounts[h];
    if (count > peakCount) {
      peakCount = count;
      peakHour = h;
    }
    
    const distractions = hourDistractions[h] || [];
    const avgDistraction = distractions.reduce((a, b) => a + b, 0) / distractions.length;
    
    if (avgDistraction < lowestAvgDistraction) {
      lowestAvgDistraction = avgDistraction;
      cleanestHour = h;
    }
    if (avgDistraction > highestAvgDistraction) {
      highestAvgDistraction = avgDistraction;
      distractedHour = h;
    }
  });
  
  // Update insights
  if (peakHourEl) peakHourEl.textContent = peakHour !== null ? formatHour(peakHour) : '--';
  if (cleanestHourEl) cleanestHourEl.textContent = cleanestHour !== null ? formatHour(cleanestHour) : '--';
  if (distractedHourEl) distractedHourEl.textContent = distractedHour !== null ? formatHour(distractedHour) : '--';
  
  // Render charts
  renderChart(sessionsChart, hourCounts);
  renderChart(distractionsChart, calculateAvgDistractions(hourDistractions));
}

function formatHour(h) {
  const hour = parseInt(h);
  if (hour === 0) return '12am';
  if (hour === 12) return '12pm';
  return hour > 12 ? `${hour - 12}pm` : `${hour}am`;
}

function calculateAvgDistractions(hourDistractions) {
  const result = {};
  Object.keys(hourDistractions).forEach(h => {
    const arr = hourDistractions[h];
    result[h] = arr.reduce((a, b) => a + b, 0) / arr.length;
  });
  return result;
}

function renderChart(container, data) {
  if (!container) return;
  container.innerHTML = '';
  
  const maxVal = Math.max(...Object.values(data), 1);
  
  for (let h = 6; h <= 23; h++) {
    const bar = document.createElement('div');
    bar.className = 'bar';
    const val = data[h] || 0;
    const height = (val / maxVal) * 100;
    bar.style.height = `${height}%`;
    bar.title = `${formatHour(h)}: ${val.toFixed ? val.toFixed(1) : val}`;
    container.appendChild(bar);
  }
}

// ====== CONTACT FORM ======
if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    if (contactSuccess) contactSuccess.classList.add('visible');
    contactForm.reset();
    setTimeout(() => {
      if (contactSuccess) contactSuccess.classList.remove('visible');
    }, 3000);
  });
}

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
  updatePricingButtons();
  
  // Render habit grid
  renderHabitGrid();
  
  // Update analytics
  updateAnalytics();
  
  // Render focus quotes
  renderFocusQuotes();
  
  // Handle initial route
  handleRoute();
}

function injectBlobGradients() {
  const svg = document.querySelector('.blob-svg');
  if (!svg) return;
  const defsElement = svg.querySelector('defs');
  if (!defsElement) return;
  
  const gradients = [
    {
      id: 'gradient1',
      colors: ['#ff1493', '#ff8c00', '#ff1493']
    },
    {
      id: 'gradient2', 
      colors: ['#8b5cf6', '#ec4899', '#8b5cf6']
    },
    {
      id: 'gradient3',
      colors: ['#f97316', '#ef4444', '#f97316']
    },
    {
      id: 'gradient4',
      colors: ['#a855f7', '#6366f1', '#a855f7']
    }
  ];
  
  gradients.forEach((g, i) => {
    const gradient = document.createElementNS('http://www.w3.org/2000/svg', 'linearGradient');
    gradient.id = g.id;
    gradient.setAttribute('gradientUnits', 'userSpaceOnUse');
    
    g.colors.forEach((color, j) => {
      const stop = document.createElementNS('http://www.w3.org/2000/svg', 'stop');
      stop.setAttribute('offset', `${j * 50}%`);
      stop.setAttribute('stop-color', color);
      gradient.appendChild(stop);
    });
    
    defsElement.appendChild(gradient);
    
    const blob = svg.querySelector(`.blob-${i + 1}`);
    if (blob) {
      blob.setAttribute('fill', `url(#${g.id})`);
    }
  });
}

// Start the app
init();
