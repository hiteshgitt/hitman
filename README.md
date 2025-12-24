# Pac-Man Game

A fully functional Pac-Man game built with Next.js, React, and TypeScript.

## Features

- 🎮 Classic Pac-Man gameplay
- 👻 Four AI-controlled ghosts with intelligent pathfinding
- ⚡ Power pellets to temporarily eat ghosts
- 🏆 Score tracking
- 🎯 Win condition (eat all dots)
- 💀 Game over condition (ghost collision)
- 🔄 Restart functionality
- ⌨️ Keyboard controls (Arrow keys or WASD)

## Getting Started

### Install Dependencies

```bash
npm install
```

### Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to play the game.

### Build for Production

```bash
npm run build
npm start
```

## How to Play

- Use **Arrow Keys** or **WASD** to move Pac-Man
- Eat all the dots to win the game
- Avoid the ghosts (red, pink, cyan, orange)
- Collect **power pellets** (large dots in corners) to turn ghosts blue and eat them for bonus points
- Press **SPACE** to restart after game over or winning

## Scoring

- Small dot: 10 points
- Power pellet: 50 points
- Eating a ghost during power mode: 200 points

## Technologies Used

- Next.js 15
- React 18
- TypeScript
- HTML5 Canvas

## Game Mechanics

- Pac-Man moves in a grid-based maze
- Ghosts use AI to chase Pac-Man (flee during power mode)
- Smooth animations with opening/closing mouth effect
- Collision detection between Pac-Man and ghosts
- 5-second power mode duration

Enjoy the game! 🎮
