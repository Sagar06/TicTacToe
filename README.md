# Tic Tac Toe

A beautiful, interactive Tic Tac Toe game built with React and Vite.

## Features

- **3x3 Game Board**: Classic Tic Tac Toe gameplay.
- **Two-Player Turn System**: Alternating turns for Player X and Player O.
- **Winner Detection**: Automatically highlights the winning row, column, or diagonal.
- **Draw Detection**: Accurately detects when the game ends in a tie.
- **Reset Option**: Start a new game anytime.
- **Modern UI**: Stunning design with glassmorphism, glowing accents, and smooth animations using pure CSS.
- **Responsive**: Fully responsive and mobile-friendly layout.

## Tech Stack

- **React**: Frontend framework (Hooks: `useState`).
- **Vite**: Next-generation frontend tooling for fast builds and hot-reloading.
- **CSS3**: Custom modern styling with CSS variables, flexbox, grid, and keyframe animations.
- **Google Fonts**: Uses the 'Outfit' font for a sleek, modern look.

## Getting Started

### Prerequisites

- Node.js (v18 or higher recommended)

### Installation

1. Clone the repository or navigate to the project directory:
   ```bash
   cd TicTacToe
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open your browser and visit the local URL provided by Vite (usually `http://localhost:5173`).

## Project Structure

```
TicTacToe/
├── index.html           # Main HTML entry point
├── package.json         # Project metadata and scripts
├── vite.config.js       # Vite configuration
└── src/
    ├── App.jsx          # Main Game component (Board, Square, Logic)
    ├── App.css          # Component-specific styles
    ├── index.css        # Global styles and CSS variables
    └── main.jsx         # React application entry point
```

## How to Play

1. Player **X** always starts first.
2. Click on any empty square on the board to place your mark.
3. The turn indicator at the top will show whose turn is next.
4. The first player to get 3 marks in a row (horizontally, vertically, or diagonally) wins the game.
5. If all squares are filled and no player has 3 in a row, the game is a draw.
6. Click the "Reset Game" button at the bottom to clear the board and play again.

## License

This project is open-source and available under the MIT License.
