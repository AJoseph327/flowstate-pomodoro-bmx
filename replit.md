# FlowState - Pomodoro Focus Environment

## Overview
FlowState is a web-based Pomodoro focus app themed as a modern boombox with a lava-lamp blob background. It helps users maintain focus during work sessions with visual and audio cues.

## Tech Stack
- **Frontend**: Vanilla HTML, CSS, JavaScript only
- **Storage**: localStorage for persistence
- **No frameworks or build tools required** (served via Vite in dev mode)

## Current Features

### Boombox V2 UI
- Top handle with depth and shadow
- Layered chassis (outer body + inner faceplate)
- Realistic speakers with outer ring, grille texture, and center cap
- Cassette deck with animated door, timer display, and "now playing" label
- Control row with VOL/TONE knobs and Pause/Give Up buttons
- Hardware details: screws, vents, feet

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
- 31-day habit grid
- Session intensity indicators (darker glow for multiple sessions)
- Stats: total sessions, day streak, total minutes
- Reset month button with confirmation
- Data persists in localStorage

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
- Insights cards:
  - "You lock in most at: X"
  - "Cleanest focus window: Y"
  - "Most distracted hour: Z"

### Landing Page Sections
- Testimonials (6 cards with Gen Z-friendly tone)
- Habit Tracker grid
- Peak Times analytics
- Contact form (fake submit)

### Motivational Messages
- 40 original lines (disciplined, calm, witty Gen Z)
- Glassy pill card appearance
- Shows every 4-6 minutes during session
- Fade in/out animation

## File Structure
```
client/
  index.html        - Main HTML structure
  src/
    index.css       - All styles (blob background, boombox, sections)
    script.js       - Timer logic, storage, analytics, UI interactions
```

## Recent Changes (Dec 2024)
- Complete boombox V2 redesign with realistic hardware elements
- Added Phase 2 features: habit grid, session logging, distraction tracking
- Added peak times analytics with charts
- Added testimonials and contact sections
- Updated all copy to modern, witty Gen Z tone
- Responsive design for mobile and desktop

## User Preferences
- No emoji in UI or test data
- Clean, confident copy without corny vibes
- Prefer localStorage over external databases for this app
- Responsive design priority
