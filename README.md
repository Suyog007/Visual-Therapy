# Visual Therapy — Amblyo Games

A desktop application for **eye vision therapy and rehabilitation**, built with Electron. Designed for use in optometry clinics and home therapy, it delivers a suite of interactive games and clinical vision charts to treat conditions like amblyopia (lazy eye), binocular vision disorders, and convergence insufficiency.

---

## Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Therapy Modes](#therapy-modes)
- [Games & Exercises](#games--exercises)
- [Vision Charts](#vision-charts)
- [Getting Started](#getting-started)
- [Project Structure](#project-structure)
- [Configuration](#configuration)
- [Build & Package](#build--package)
- [License](#license)

---

## Overview

Visual Therapy is an Electron-based desktop application that turns standard vision therapy exercises into engaging games. It supports multiple therapeutic color modes to target different eye conditions, calibrates to the user's display for accurate Snellen-notation sizing, and lets therapists configure difficulty levels per session.

The app is intended to be prescribed and supervised by an eye care professional.

---

## Features

- **13+ therapeutic games** implemented with HTML5 Canvas
- **4 vision chart tests** for clinical assessment
- **3 therapy color modes** — Monocular, MFBF, Anti-Suppression
- **Display calibration** — maps physical screen size to accurate visual-acuity measurements (Snellen notation 6/6 – 6/60)
- **Difficulty levels** — per-game speed, size, and complexity settings
- **Authentication system** — time-limited access control for clinic deployment
- **Sound feedback** — audio cues during gameplay
- **Keyboard shortcut** — `Ctrl+H` for in-app help page

---

## Therapy Modes

| Mode | Description | Use Case |
|------|-------------|----------|
| **Monocular** | Standard white background, black elements | General vision training, one eye covered |
| **MFBF** (Mild-to-Moderate Binocular Fusion) | Left eye = blue objects, right eye = red objects on black | Binocular vision disorders |
| **Anti-Suppression** | Alternating blue/red stimuli | Amblyopia (lazy eye) treatment |
| **Charts** | Clinical letter and movement charts | Visual acuity assessment |

---

## Games & Exercises

Each game trains a specific aspect of visual function:

| Game | Visual Skill Targeted |
|------|----------------------|
| **Find the Target** | Visual search, attention |
| **Follow the Letters** | Smooth pursuit, tracking |
| **Fruit Catch** | Hand-eye coordination, saccades |
| **Saccade** | Rapid saccadic eye movements |
| **Pursuit** | Smooth pursuit eye movement |
| **Flip the Letter** | Letter recognition, focus |
| **Ping Pong** | Binocular coordination, tracking |
| **Brick Breaker** | Anticipatory eye movement |
| **Flappy Bird** | Focus, reaction time |
| **Snake** | Peripheral awareness |
| **Pac-Man** | Peripheral vision, scanning |
| **Goalie** | Vergence, reaction |
| **Capture the Target** | Visual attention, saccades |

---

## Vision Charts

| Chart | Purpose |
|-------|---------|
| **Letter Chart** | Standard Snellen-style acuity |
| **Saccadic Chart** | Saccadic fixation accuracy |
| **Peripheral Chart** | Peripheral field testing |
| **Bar Chart** | Orientation discrimination |

---

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) v16 or higher
- npm

### Install

```bash
git clone https://github.com/Suyog007/Visual-Therapy.git
cd Visual-Therapy
npm install
```

### Run

```bash
npm start
```

The app will open in an Electron window. On first launch you will be taken through:

1. **Login** — enter credentials provided by your clinic
2. **Display Calibration** — hold a credit card to the screen to set physical DPI
3. **Color Calibration** — adjust display color balance
4. **Theme Selection** — choose a therapy mode
5. **Game Selection** — pick an exercise and difficulty level

---

## Project Structure

```
VisualTherapy/
├── index.html            # Login page (entry point)
├── main.js               # Electron main process
├── package.json
├── build.js              # Windows installer builder
│
├── html/                 # All game and UI pages
│   ├── mainPage.html
│   ├── themePage.html
│   ├── gamelist.html
│   ├── calibration.html
│   ├── colorcalibration.html
│   ├── select_level.html
│   ├── helpPage.html
│   └── [game].html       # One file per game / chart
│
├── js/                   # JavaScript modules
│   ├── index.js          # Login handler
│   ├── authentication.js # Auth & license validation
│   ├── checkAuth.js      # Session auth check
│   ├── utilities.js      # Color & font size helpers
│   ├── button.js         # Liquid button animation
│   ├── loginModel.js
│   └── jquery.js / popper.js
│
├── css/                  # Stylesheets
│
├── images/               # Game sprites and assets
│   ├── pingpong/
│   ├── flappy/
│   ├── brick/
│   └── fruit_catch/
│
├── theme.json            # Color schemes for each therapy mode
├── displayName.json      # Human-readable game/theme names
├── levels.json           # Difficulty configuration per game
└── colors.json           # Extended color palette
```

---

## Configuration

### `theme.json`
Defines color values for every game under each therapy mode (`monocular`, `mfbf`, `antiSuppression`, `charts`).

### `levels.json`
Per-game difficulty settings: visual acuity level (Snellen), paddle dimensions, ball speed, font size, target count, etc.

### `displayName.json`
Maps internal game identifiers to display-friendly names shown in the UI.

### Calibration Data
Stored in a local file as pixels-per-inch (`inchData`). Used by `utilities.js` to convert Snellen notation to actual on-screen pixel sizes.

---

## Build & Package

### Windows Installer

```bash
npm run build
```

Uses `electron-builder` and `electron-winstaller` to produce a Windows installer in the `build/` directory.

### Package (cross-platform)

```bash
npm run package
```

---

## License

[MIT](LICENSE)

---

## Acknowledgements

Original application developed as a clinical vision therapy tool. Game logic, therapy modes, and visual acuity calibration designed in collaboration with vision therapy practitioners.
