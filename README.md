# Night Focus - Productivity Hub

> A sophisticated Electron-based desktop productivity suite featuring real-time calendar management, persistent task tracking, Pomodoro timer, and integrated media player.

[![Electron](https://img.shields.io/badge/Electron-28.0.0-47848F?logo=electron)](https://www.electronjs.org/)
[![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-F7DF1E?logo=javascript)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![CSS3](https://img.shields.io/badge/CSS3-Advanced-1572B6?logo=css3)](https://www.w3.org/Style/CSS/)

---

## Overview

Night Focus is a modern desktop application designed to enhance productivity through an elegant dark-themed interface. Built with Electron.js, it combines essential productivity tools in a single, cohesive environment optimized for focus and efficiency.

### Key Highlights

- **Real-time Calendar System** - Dynamic date/time display with visual month grid
- **Persistent Task Management** - localStorage-backed task list with CRUD operations
- **Pomodoro Focus Timer** - Customizable countdown with keyboard shortcuts and audio alerts
- **Integrated Media Player** - Local video playback for background ambiance
- **Modern UI/UX** - Glass morphism, CRT effects, and smooth animations
- **Dark Theme Optimization** - Carefully crafted color palette for reduced eye strain

---

## Architecture

### Technology Stack

| Component | Technology | Purpose |
|-----------|------------|---------|
| **Desktop Framework** | Electron.js 28.0.0 | Cross-platform desktop application |
| **Frontend** | Vanilla JavaScript (ES6+) | Application logic and interactivity |
| **Styling** | CSS3 (Custom) | Advanced visual effects and theming |
| **Data Persistence** | localStorage API | Client-side task storage |
| **Media** | HTML5 Video | Local video playback |
| **Typography** | Plus Jakarta Sans, Space Mono | Custom font implementation |

### Project Structure

```
Calendar/
├── assets/
│   ├── images/
│   │   └── star-removebg-preview.png    # Decorative UI elements
│   └── videos/
│       └── NoWayBackNow.mp4             # ENHYPEN media content
├── css/
│   └── style.css                        # Complete application styles
├── js/
│   └── renderer.js                      # Renderer process logic
├── main.js                              # Electron main process
├── index.html                           # Application markup
├── package.json                         # Project metadata & dependencies
└── README.md                            # Documentation
```

---

## Installation

### System Requirements

- **Node.js**: v14.0.0 or higher
- **npm**: v6.0.0 or higher (bundled with Node.js)
- **OS**: Windows 10/11, macOS 10.13+, or Linux

### Setup Instructions

1. **Clone or download** the project repository

2. **Install dependencies**
   ```bash
   cd Calendar
   npm install
   ```

3. **Launch application**
   ```bash
   npm start
   ```

### Development Mode

```bash
npm run dev
```

---

## Features Documentation

### 📅 Calendar Module

**Capabilities:**
- Live date/time synchronization (1-second intervals)
- Dynamic month grid generation (7×6 layout)
- Current day highlighting with custom styling
- Previous/next month overflow visualization
- Locale-aware formatting (en-US)

**Implementation:**
- JavaScript `Date` object for time management
- DOM manipulation for grid rendering
- CSS Grid layout for responsive design

### ✅ Task Manager

**Capabilities:**
- Create tasks via input field or Enter key
- Delete tasks with individual removal buttons
- Automatic data persistence using localStorage
- Task list restoration on app restart
- Smooth interaction animations

**Data Structure:**
```javascript
tasks: Array<string>  // Stored as JSON in localStorage
```

**Storage Key:** `tasks`

### ⏰ Focus Timer (Pomodoro Technique)

**Capabilities:**
- Configurable duration (1-120 minutes)
- Start, Pause, and Reset controls
- Real-time countdown display (MM:SS format)
- Audio notification on completion
- Visual feedback (pulse animation)
- Keyboard shortcuts for efficiency

**Keyboard Shortcuts:**
| Shortcut | Action |
|----------|--------|
| `Ctrl/Cmd + Space` | Toggle Start/Pause |
| `Ctrl/Cmd + R` | Reset timer |

**Technical Details:**
- `setInterval` for countdown mechanism
- Web Audio API for notification sound (800Hz sine wave)
- CSS animations for visual feedback

### 🎵 Media Player

**Capabilities:**
- HTML5 video playback
- Standard media controls (play, pause, volume, fullscreen)
- Loop playback mode
- Error handling with fallback UI
- Preload optimization

**Supported Format:** MP4 (H.264 codec recommended)

**File Location:** `assets/videos/NoWayBackNow.mp4`

---

## Customization

### 🎨 Theming & Personalization

**Night Focus is a fully customizable template.** While this version is themed around ENHYPEN, all visual assets and media content can be easily modified to match your preferences.

### Customizable Elements

**Media Player** (`index.html`)
```html
<!-- Replace video file path with your preferred content -->
<source src="assets/videos/YOUR_VIDEO.mp4" type="video/mp4">
```

**Aesthetic Images** (`index.html`)
```html
<!-- Replace Pinterest URLs with your own images -->
<img src="YOUR_IMAGE_URL" alt="Custom Aesthetic">
```

**Decorative Assets** (`assets/images/`)
- Replace `star-removebg-preview.png` with your preferred decoration
- Update CSS classes in `style.css` to modify animations

**Color Scheme** (`css/style.css`)
- Modify CSS custom properties to change the entire color palette
- Search for hex codes (e.g., `#0a1128`) and replace globally

**Typography** (`css/style.css`)
- Change `font-family` declarations to use different fonts
- Update Google Fonts imports in style.css

### Current Theme: ENHYPEN Edition

This specific implementation features:
- ENHYPEN "No Way Back Now" music video
- Dark blue aesthetic inspired by ENHYPEN's visual identity
- K-pop themed aesthetic gallery images
- Star decorations matching the night/space theme

**Note:** Replace media files and update references in the source code to create your own personalized productivity hub.

---

## Design System

### Color Palette

```css
/* Primary Colors */
--navy-deep: #0a1128;        /* Primary background */
--navy-dark: #1b2838;        /* Secondary background */
--blue-dark: #2d4059;        /* Card backgrounds */

/* Accent Colors */
--blue-mid: #415a77;         /* Borders, subtle accents */
--blue-bright: #5e8fb3;      /* Interactive elements */
--blue-light: #7a9bb5;       /* Hover states */

/* Text Colors */
--text-primary: #c9d6df;     /* Primary text */
--text-secondary: #9eb3c7;   /* Secondary text */

/* Highlight Colors */
--sky-light: #e0f2fe;        /* Title highlights */
--sky-mid: #bae6fd;          /* Gradient accents */
--sky-bright: #7dd3fc;       /* Active states */
```

### Typography

- **Body Font**: Plus Jakarta Sans (Sans-serif)
  - Weight: 300-700
  - Usage: UI elements, text content
  
- **Monospace Font**: Space Mono
  - Weight: 400
  - Usage: Timer display, code elements

### Visual Effects

**Glass Morphism:**
```css
backdrop-filter: blur(20px);
background: rgba(45, 64, 89, 0.15);
border: 1px solid rgba(94, 143, 179, 0.2);
```

**CRT Terminal Effects:**
- Scanline overlay (repeating-linear-gradient)
- Vignette (radial-gradient opacity)
- Noise texture (SVG filter)

**Animations:**
- Star twinkle (opacity: 0.12 ↔ 0.22)
- 360° rotation (20-38s duration)
- Pulse effect on timer completion

---

## API Reference

### Calendar Functions

```javascript
updateDateTime()          // Updates date/time display
generateCalendar()        // Renders calendar grid
```

### Task Manager Functions

```javascript
loadTasks()              // Retrieves tasks from localStorage
saveTasks()              // Persists tasks to localStorage
renderTasks()            // Updates DOM with task list
addTask()                // Creates new task
deleteTask(index)        // Removes task by index
```

### Timer Functions

```javascript
startTimer()             // Begins countdown
pauseTimer()             // Pauses countdown
resetTimer()             // Resets to initial state
updateTimerDisplay()     // Refreshes timer UI
playNotificationSound()  // Plays completion alert
```

---

## Troubleshooting

### Application Issues

**Problem:** App fails to launch
- **Solution**: Verify Node.js installation (`node --version`)
- **Solution**: Reinstall dependencies (`npm install`)

**Problem:** Tasks not persisting
- **Solution**: Check browser console for errors
- **Solution**: Ensure localStorage is enabled (not in private mode)
- **Solution**: Verify write permissions in app directory

**Problem:** Video player shows black screen
- **Solution**: Confirm file exists at `assets/videos/NoWayBackNow.mp4`
- **Solution**: Verify MP4 format and codec compatibility
- **Solution**: Check file permissions
- **Solution**: Try re-encoding video to H.264

### Performance Optimization

- **Large task lists**: Consider implementing pagination (>100 tasks)
- **Video file size**: Keep under 100MB for optimal loading
- **Memory usage**: Restart app if running for extended periods (24+ hours)

---

## Copyright & Attribution

### Music Content

**ENHYPEN - "No Way Back Now"**
- **Artist**: ENHYPEN
- **Rights Holder**: © BELIFT LAB Inc. / HYBE Labels
- **Source**: [YouTube](https://www.youtube.com/watch?v=3s3BVG798aU)
- **Usage**: Personal, non-commercial purposes only
- **Disclaimer**: No copyright infringement intended. All rights belong to their respective owners.

**Note**: This application includes copyrighted material under fair use for personal productivity enhancement. Commercial use or distribution is prohibited. Users are responsible for ensuring compliance with local copyright laws.

### Third-Party Resources

- **Electron.js**: MIT License
- **Google Fonts** (Plus Jakarta Sans, Space Mono): Open Font License
- **Pinterest Images**: Used for aesthetic purposes (educational/personal use)

---

## License

**MIT License** - Open source for personal and educational use.

### Permissions
✅ Private use  
✅ Modification  
✅ Distribution (with attribution)

### Limitations
❌ Commercial use without permission  
❌ Resale of source code  
❌ Redistribution of ENHYPEN media content

---

## Changelog

### Version 2.0 (February 2026)
- Complete UI redesign with dark blue theme
- Added glass morphism and CRT effects
- Implemented keyboard shortcuts
- Integrated local video player
- Organized project structure with asset folders
- Enhanced error handling and user feedback

### Version 1.0 (Initial Release)
- Basic calendar, task manager, and timer functionality
- Y2K-inspired pink/purple theme

---

## Development Roadmap

**Future Enhancements:**
- [ ] Task categories and tags
- [ ] Calendar event creation
- [ ] Data export (JSON/CSV)
- [ ] Custom themes
- [ ] Settings panel
- [ ] Multi-language support
- [ ] Cloud sync (optional)

---

## Author & Contact

**Project**: Night Focus - Productivity Hub  
**Version**: 2.0  
**Last Updated**: February 17, 2026  
**Status**: Active Development

---

*Built with focus, designed for productivity* 🌙

