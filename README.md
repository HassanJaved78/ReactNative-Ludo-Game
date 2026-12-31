# Ludo Game

A feature-rich Ludo game built with **React Native CLI and JavaScript**. The project includes animated pawn movement, multiplayer turn management, team modes, sound effects, a turn timer, and a custom game interface.

---

## Table of Contents

1. [Project Overview](#project-overview)
2. [Features](#features)
3. [Technologies Used](#technologies-used)
4. [Project Structure](#project-structure)
5. [Installation](#installation)
6. [Running the App](#running-the-app)
7. [Game Rules and Mechanics](#game-rules-and-mechanics)
8. [Game Timer](#game-timer)
9. [Sound Effects](#sound-effects)
10. [Pawn Movement and Animation](#pawn-movement-and-animation)
11. [State Management](#state-management)
12. [Android APK Build](#android-apk-build)
13. [Important Game Files](#important-game-files)
14. [Troubleshooting](#troubleshooting)
15. [Future Improvements](#future-improvements)

---

## Project Overview

This project is a digital implementation of the traditional Ludo board game.

It is developed using React Native CLI, with JavaScript as the primary programming language.

The game supports four colored players:

- Red
- Blue
- Green
- Yellow

Players move their pawns around the board by rolling dice. The objective is to move all four pawns from the home base, around the board, through their respective home lanes, and into the final home position.

The project also includes team-based gameplay, automatic turn handling, animated movement, sound effects, and a countdown timer.

---

## Features

### Game Modes

- Four-player Ludo gameplay.
- Team-based 2 vs 2 gameplay.
- Player setup before starting a game.
- Player and team identification.
- Winner detection.

### Game Board

- Traditional four-color Ludo board.
- Red, Blue, Green, and Yellow home areas.
- Individual player home lanes.
- Shared movement track.
- Center finishing area.
- Safe spots.
- Pawn positioning and stacking.

### Dice System

- Four dice displayed around the board.
- Each player's dice uses their respective player color.
- Only the active player's dice can be rolled.
- Dice rolling animation.
- Dice result displayed using dots.
- Extra turn when a player rolls a six.

### Pawn Movement

- Animated pawn movement.
- Movement based on dice results.
- Legal movement validation.
- Exact finishing requirement.
- Home-lane movement.
- Pawn capture mechanics.
- Safe-spot protection.
- Extra turn after capturing an opponent.
- Extra turn after finishing a pawn.

### Turn Management

- Automatic player turn rotation.
- Completed players are skipped.
- Automatic skipping when no pawn can move.
- Extra turns for qualifying moves.
- Team victory detection.

### Turn Timer

- 30-second countdown for each turn.
- Timer displayed as a draining border around the active player's dice.
- Smooth countdown animation.
- Green, yellow, and red timer color progression.
- Automatic turn skip when the timer reaches zero.
- Timer resets when a new turn begins.
- Timer also resets when the same player receives an extra turn.
- Rolling the dice does not independently reset the timer.

### Sound Effects

The game includes sound effects for:

- Dice rolling.
- Game start.
- Pawn movement.
- Capturing an opponent.
- Reaching a safe spot.
- Winning the game.

### Screens

- Home Screen.
- Game Setup Screen.
- Game Screen.
- Winner Screen.

### Additional Features

- Custom confirmation modal.
- Game reset and leave-game confirmation.
- Developer testing panel.
- Visual player turn indicator.
- Animated directional turn arrow.
- Team badges and player indicators.

---

## Technologies Used

| Technology            | Purpose                        |
| --------------------- | ------------------------------ |
| React Native CLI      | Mobile application development |
| JavaScript            | Application and game logic     |
| Zustand               | Global state management        |
| React Navigation      | Screen navigation              |
| React Native SVG      | Board and visual elements      |
| React Native Sound    | Sound effects                  |
| React Native Animated | UI and movement animations     |
| Android Gradle        | Android application building   |

**React Native version:** 0.89.1

**Development platform:** Windows

**Primary language:** JavaScript

---

## Project Structure

The main source code is organized inside the `src` directory.

```text
LudoGame/
│
├── android/
│   └── app/
│       └── src/
│           └── main/
│               └── res/
│                   └── raw/
│                       ├── dice_roll.mp3
│                       ├── game_start.mp3
│                       ├── pawn_move.mp3
│                       ├── capture.mp3
│                       ├── safe_spot.mp3
│                       └── home_win.mp3
│
├── src/
│   │
│   ├── assets/
│   │   └── images/
│   │       └── arrow.png
│   │
│   ├── components/
│   │   │
│   │   ├── board/
│   │   │   ├── BoardCell.js
│   │   │   ├── CenterFinish.js
│   │   │   ├── LudoBoard.js
│   │   │   └── TokenPawn.js
│   │   │
│   │   ├── dice/
│   │   │   └── Dice.js
│   │   │
│   │   ├── game/
│   │   │   ├── GameHeader.js
│   │   │   ├── TurnIndicator.js
│   │   │   ├── PlayerBar.js
│   │   │   ├── GameControls.js
│   │   │   ├── PlayerDice.js
│   │   │   ├── DeveloperTestPanel.js
│   │   │   └── ConfirmModal.js
│   │   │
│   │   └── screens/
│   │       ├── HomeScreen.js
│   │       ├── GameSetupScreen.js
│   │       ├── GameScreen.js
│   │       └── WinnerScreen.js
│   │
│   ├── game/
│   │   ├── gameModes.js
│   │   ├── gameConfig.js
│   │   ├── gameEngine.js
│   │   ├── winLogic.js
│   │   ├── turnLogic.js
│   │   ├── capture.js
│   │   ├── movement.js
│   │   ├── dice.js
│   │   ├── boardConfig.js
│   │   └── soundManager.js
│   │
│   └── store/
│       └── gameStore.js
│
├── App.js
├── package.json
├── package-lock.json
└── README.md
```

_Note: This is the documented main structure. Other project configuration files and additional components may also exist._

---

## Installation

### 1. Requirements

Before running the project, install:

- Node.js
- npm
- React Native development environment
- Android Studio
- Android SDK
- Java Development Kit compatible with the project's Android Gradle configuration
- Android emulator or physical Android device

### 2. Open the Project

Open Command Prompt or PowerShell and navigate to:

```bash
cd /d F:\LudoGame
```

### 3. Install Dependencies

Run:

```bash
npm install
```

### 4. Start Metro

```bash
npx react-native start
```

Keep Metro running while launching the Android application.

---

## Running the App

Connect an Android device with USB debugging enabled or start an Android emulator.

Open another terminal:

```bash
cd /d F:\LudoGame
```

Run:

```bash
npx react-native run-android
```

The application should build and launch on the connected Android device or emulator.

---

## Game Rules and Mechanics

### 1. Starting a Pawn

A pawn starts inside its player's home base.

A player must roll a six to bring a pawn onto the starting position of the board.

### 2. Moving Pawns

After rolling the dice, the player can select a pawn that has a legal move.

The pawn moves according to the dice value.

For example:

- Dice result 2: Move two steps.
- Dice result 4: Move four steps.
- Dice result 6: Move six steps.

Invalid moves are prevented by the game logic.

### 3. Extra Turns

A player receives another turn when:

- They roll a six.
- They capture an opponent's pawn.
- They successfully finish a pawn.

### 4. Capturing Opponents

When a pawn lands on an opponent's capturable position, the opponent's pawn is returned to its home base.

The capturing player receives another turn.

Safe positions protect pawns from capture.

### 5. Home Lane

After completing the main board route, a pawn enters its player's home lane.

The home lane uses steps 51 through 56.

### 6. Finishing a Pawn

A pawn must reach the exact final step.

The final step is 56.

A pawn cannot move beyond the final position.

### 7. Winning

A player wins by successfully finishing all four pawns.

In team mode, the team wins when all required teammates have finished their pawns.

Players who have completed all their pawns are automatically skipped during subsequent turn selection.

---

## Game Timer

The game includes a 30-second timer for each player's turn.

### Timer Behavior

- The timer begins at 30 seconds.
- The timer is displayed around the active player's dice.
- The border gradually drains as time passes.
- Its color changes from green to yellow and then red.
- When the timer reaches zero, the current player's turn is skipped.

The timer resets when the next player becomes active.

If a player receives an extra turn after rolling a six, capturing an opponent, or finishing a pawn, the timer starts again for that player's new turn.

**Important:** Rolling the dice does not itself restart the timer.

The game also has a separate automatic skip mechanism for situations where a player rolls but has no legal pawn movement. That existing no-moves behavior is independent of the 30-second timer.

---

## Sound Effects

Sound effects are managed through:

```text
src/game/soundManager.js
```

The project uses `react-native-sound`.

### Audio Files

All Android sound files are stored in:

```text
android/app/src/main/res/raw/
```

| File             | Purpose               |
| ---------------- | --------------------- |
| `dice_roll.mp3`  | Dice rolling          |
| `game_start.mp3` | Starting a game       |
| `pawn_move.mp3`  | Pawn movement         |
| `capture.mp3`    | Capturing an opponent |
| `safe_spot.mp3`  | Reaching a safe spot  |
| `home_win.mp3`   | Winning the game      |

### Sound Manager

The sound manager:

- Loads the audio files.
- Tracks which sounds have finished loading.
- Handles sound requests made before loading completes.
- Plays the requested sound.
- Resets playback position before replaying a sound.

The main function is:

```javascript
playSound('dice');
```

Other available sound keys:

```javascript
playSound('start');
playSound('move');
playSound('capture');
playSound('safe');
playSound('win');
```

---

## Pawn Movement and Animation

Pawn movement is handled by the board components and game engine.

The movement system separates two responsibilities:

1. Calculating the legal destination.
2. Visually animating the pawn to that destination.

This allows the game to validate moves while displaying animated movement on the board.

The main movement files are:

- `TokenPawn.js`
- `BoardCell.js`
- `LudoBoard.js`
- `movement.js`
- `gameEngine.js`

### Movement Validation

The movement system prevents:

- Moving a pawn without a valid dice result.
- Entering the board without rolling a six.
- Moving a finished pawn.
- Moving beyond the final step.
- Selecting an invalid pawn.

### Movement Limits

```javascript
// A pawn enters the board on a six.
token.steps === -1;

// Home lane begins.
51;

// Final finishing position.
56;
```

---

## State Management

The project uses Zustand for global game state management.

Main store:

```text
src/store/gameStore.js
```

The store manages information such as:

- Players.
- Player colors.
- Current player.
- Pawn positions.
- Dice value.
- Dice rolling state.
- Movable pawns.
- Winner information.
- Game setup and reset.
- Turn progression.
- Sound-effect triggers.

The game engine handles the core gameplay calculations, while Zustand stores and updates the current game state.

---

## Android APK Build

To generate an Android debug APK:

### Step 1: Open the Project Directory

```bash
cd /d F:\LudoGame
```

### Step 2: Open Android Directory

```bash
cd android
```

### Step 3: Build the APK

On Windows:

```bash
gradlew assembleDebug
```

Wait for Gradle to complete the build.

### Step 4: Locate the APK

The generated APK is located at:

```text
F:\LudoGame\android\app\build\outputs\apk\debug\app-debug.apk
```

You can copy this APK to an Android phone and install it.

For public distribution, create a properly signed release APK or Android App Bundle instead of distributing the debug build.

---

## Important Game Files

| File              | Responsibility                                   |
| ----------------- | ------------------------------------------------ |
| `gameEngine.js`   | Main game operations and gameplay coordination   |
| `gameStore.js`    | Global game state and actions                    |
| `movement.js`     | Pawn movement calculations                       |
| `dice.js`         | Dice rolling and movement validation             |
| `turnLogic.js`    | Turn rotation and player skipping                |
| `capture.js`      | Opponent capture and pawn reset                  |
| `winLogic.js`     | Player and team victory checks                   |
| `gameModes.js`    | Game mode definitions                            |
| `gameConfig.js`   | Game configuration                               |
| `boardConfig.js`  | Board positions and route configuration          |
| `soundManager.js` | Sound loading and playback                       |
| `LudoBoard.js`    | Main board rendering and pawn movement animation |
| `BoardCell.js`    | Individual board cells and pawn display          |
| `TokenPawn.js`    | Pawn visual component                            |
| `Dice.js`         | Dice interface and animation                     |
| `PlayerDice.js`   | Player-specific dice and turn indicators         |
| `GameScreen.js`   | Main gameplay screen and timer                   |
| `WinnerScreen.js` | Game winner display                              |
| `ConfirmModal.js` | Custom confirmation dialogs                      |

---

## Screenshots

Here are some screenshots of the Ludo Game application.

### Game Screen

![Ludo Game Board](screenshots/game-screen.jpeg)

---

## Future Improvements

Potential future additions include:

- Online multiplayer.
- Private rooms and room codes.
- Player avatars and profiles.
- Player statistics.
- Match history.
- More sound and animation effects.
- Improved game settings.
- Custom board themes.
- In-game chat.
- Leaderboards.
- Release builds and app-store distribution.

---

## Development Notes

- The project is developed using JavaScript.
- React Native CLI is used instead of Expo.
- Existing game logic should be preserved when making UI changes.
- Movement validation should remain inside the game logic.
- Sound effects should be triggered through the sound manager.
- Turn progression should remain centralized in the turn logic.
- Timer-based skipping should not break the existing no-legal-moves automatic skip behavior.

---

## Project Status

The project includes the main Ludo gameplay system, four-player board, team gameplay, pawn movement, dice system, turn management, capture mechanics, winner detection, sound effects, and a 30-second turn timer.

**Platform:** Android

**Framework:** React Native CLI

**Language:** JavaScript

**Project Location:** `F:\LudoGame`

**Status:** Under development
