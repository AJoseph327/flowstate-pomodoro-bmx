# FlowState - Pomodoro Focus Environment

## Overview
FlowState is a web-based Pomodoro focus app themed as a modern boombox with a lava-lamp blob background. It helps users maintain focus during work sessions with visual and audio cues.

## Tech Stack
- **Frontend**: Vanilla HTML, CSS, JavaScript only
- **Storage**: localStorage for persistence
- **No frameworks or build tools required** (served via Vite in dev mode)

## Current Features

### Boombox V3 UI
- Antenna on top-right (angled 15 degrees)
- Thinner metal bar handle with side mount points
- Top control strip with PLAY/STOP/REC buttons
- Layered chassis (outer body + inner faceplate)
- Realistic speakers with outer ring, dot-pattern grille texture, and center cap
- Cassette deck with animated door, timer display, and "now playing" label
- Control row with VOL/TONE knobs and Pause/Give Up buttons
- Hardware details: screws, vents, feet
- Wider proportions for better visual balance

### Sticky Header Navigation
- FlowState logo with gradient text
- Center navigation links (Home, Habit Tracker, Peak Times, What the Focus Says)
- Auth buttons: Sign up, Log in, Upgrade, Log out
- Mobile hamburger menu with dropdown navigation

### Simulated Auth System
- localStorage-based authentication (isLoggedIn, isPaid states)
- Login/Logout/Signup/Upgrade button handlers
- Persistent auth state across page refreshes

### Feature Gating
- **Habit Tracker**: Day 1 only if not logged in, Days 1-7 if logged in but not paid, full 31 days if paid
- **Peak Times**: Fully locked unless logged in AND paid
- **What the Focus Says**: Shows 3 quotes if not logged in, 6 if logged in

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
2. Testimonials (6 cards with realistic user reviews)
3. Peak Times analytics
4. Contact form (fake submit)
5. What the Focus Says (last)

### What the Focus Says Section
- Quote feed with shuffle button
- Displays 3 quotes (logged out) or 6 quotes (logged in)
- Gating overlay for logged-out users
- Shuffle button to randomize quotes

### Motivational Messages
- 40 original lines with unhinged, funny Gen Z humor
- Examples: "Your ancestors survived plagues for you to alt-tab to Reddit?"
- Glassy pill card appearance during sessions
- Shows every 4-6 minutes during active session
- Fade in/out animation

## File Structure
```
client/
  index.html        - Main HTML structure
  src/
    index.css       - All styles (blob background, boombox, sections, gating)
    script.js       - Timer logic, storage, analytics, auth, gating, UI interactions
```

## Recent Changes (Dec 2024)
- Upgraded to Boombox V3 with antenna, thinner handle, control strip, better speakers
- Added sticky header with logo, nav links, auth buttons, mobile hamburger menu
- Implemented simulated auth system with localStorage
- Added feature gating for Habit Tracker, Peak Times, What the Focus Says
- Created "What the Focus Says" section with shuffle functionality
- Reordered sections: Habit Tracker, Testimonials, Peak Times, Contact, What the Focus Says
- Updated 40 motivational messages to unhinged Gen Z humor
- Added gating overlays with blur backdrop and lock icons

## User Preferences
- No emoji in UI or test data
- Motivational quotes should be funny/unhinged Gen Z humor (not testimonials)
- Testimonials should be realistic user reviews
- Prefer localStorage over external databases
- Responsive design priority
