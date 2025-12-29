# FlowState - Pomodoro Focus Environment

## Overview
FlowState is a web-based Pomodoro focus app themed as a modern boombox with a lava-lamp blob background. It helps users maintain focus during work sessions with visual and audio cues.

## Tech Stack
- **Frontend**: Vanilla HTML, CSS, JavaScript only
- **Storage**: localStorage for persistence
- **Routing**: Hash-based client-side routing
- **No frameworks or build tools required** (served via Vite in dev mode)

## Current Features

### Multi-Page Routing
- Hash-based routing: #/home, #/signup, #/login, #/pricing
- Page containers that show/hide based on route
- Navigation in header updates based on current route

### Boombox V3 UI (Compact)
- Antenna on top-right (angled 15 degrees)
- Thinner metal bar handle with side mount points
- Top control strip with PLAY/STOP/REC buttons
- Compact layout with reduced spacing
- Smaller speakers (110px) and tighter center panel
- Cassette deck with timer display and "now playing" label
- Control row with VOL/TONE knobs and Pause/Give Up buttons

### Sticky Header Navigation
- FlowState logo linking to home
- Center navigation: Home, Pricing
- Auth buttons: Sign up, Log in, Account, Log out, Upgrade
- Mobile hamburger menu with dropdown navigation

### Auth System (localStorage)
- User object stored in localStorage.user (JSON)
- isLoggedIn flag for auth state
- plan field: "free" | "monthly" | "yearly"
- Sign up creates user with firstName, lastName, email
- Log in matches email or creates lightweight user
- Log out clears isLoggedIn but keeps user/plan

### Pricing Page
- Three tiers: Free ($0), Monthly ($20,000,000), Yearly ($240,000,000)
- Dynamic button states based on current plan
- "Log in to upgrade" for non-authenticated users
- Premium styling with feature lists

### Feature Gating (by plan)
- **Pomodoro Timer**: Available to everyone
- **Habit Tracker**: Day 1 only (logged out/free), full 31 days (paid)
- **Peak Times**: Locked unless logged in AND paid
- **What the Focus Says**: 3 quotes (logged out), 5 quotes (free), 10 quotes (paid)
- **Newsletter**: Only visible for paid plans

### Timer System
- Preset buttons: 25, 45, 55 minutes + custom input
- "Lock in" countdown animation (3, 2, 1, LOCK IN)
- Pause and resume functionality
- Timer stays accurate even when tab loses focus

### Music Integration
- Music modal: Spotify, Apple Music links, or "Raw focus" (silence mode)
- "Now playing" label with platform badge
- Music notes emit from speakers when music is active
- Intensity slider controls note emission rate
- Speakers glow/pulse during active music mode

### Habit Tracker
- 31-day habit grid with locked state styling
- Session intensity indicators (darker glow for multiple sessions)
- Stats: total sessions, day streak, total minutes
- Reset month button with confirmation
- Gating overlay with login/upgrade prompts

### Session Logging
- Each completed session records:
  - Start/end timestamps
  - Duration minutes
  - Platform chosen (spotify, apple, silence, custom)
  - Distraction count
- Sessions stored in localStorage

### Distraction Tracking
- Tracks tab visibility changes during active sessions
- Shows distraction count in real-time
- Used for analytics insights

### Peak Times Analytics
- Sessions by hour bar chart
- Average distractions by hour bar chart
- Insights cards with peak/cleanest/distracted hours
- Gating overlay for non-paid users

### Landing Page Sections (Order)
1. Habit Tracker
2. Testimonials (6 realistic user reviews)
3. Peak Times analytics
4. Newsletter (paid users only)
5. Contact form
6. What the Focus Says

### Motivational Messages
- 40 original lines with unhinged, funny Gen Z humor
- Glassy pill card appearance during sessions
- Shows every 4-6 minutes during active session
- Fade in/out animation

## File Structure
```
client/
  index.html        - Main HTML with page containers for routing
  src/
    index.css       - All styles (blob background, boombox, pages, gating)
    script.js       - Routing, auth, timer, storage, analytics, gating
```

## Recent Changes (Dec 2024)
- Added hash-based client-side routing with 4 pages
- Created Sign Up and Log In pages with localStorage auth
- Created Pricing page with 3 tiers ($0, $20M, $240M)
- Updated header nav with routing and dynamic auth buttons
- Changed gating from isPaid boolean to plan-based (free/monthly/yearly)
- Tightened boombox layout (smaller speakers, reduced padding, compact center)
- Added Newsletter section for paid users

## User Preferences
- No emoji in UI or test data
- Motivational quotes should be funny/unhinged Gen Z humor
- Testimonials should be realistic user reviews
- Prefer localStorage over external databases
- Responsive design priority
