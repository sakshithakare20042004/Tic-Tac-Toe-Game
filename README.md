# ​ Tic Tac Toe Game (User vs Computer)

An engaging and interactive **Tic-Tac-Toe** game built using **HTML**, **CSS**, and **JavaScript**, where a player competes against a computer-controlled opponent. Perfect for honing your logic and strategy skills while enjoying a timeless classic.

---

##  Project Overview

This project provides:

- **Single-player gameplay** against a simple but effective AI (computer).
- A minimalist, clean, and responsive frontend experience.
- Game logic powered by vanilla JavaScript—no external libraries required.
- A "Restart Game" feature to play again instantly.

Excellent for front-end learning and practicing user interaction logic.

---

##  Technologies Used

- **HTML5** – Defines the game board and UI structure.
- **CSS3** – Provides styling and responsive layout using Flexbox/Grid.
- **JavaScript (ES6)** – Encapsulates game state, move checking, win/draw conditions, and AI move generation.

---

##  Project Structure

Tic-Tac-Toe-Game/
├── index.html # Main game page with the 3×3 grid
├── style.css # CSS style rules and responsive layout
├── script.js # Game logic and AI behavior
└── README.md # Project overview (you’re reading it!)


---

##  How to Run

1. **Clone the repository**
   ```bash
   git clone https://github.com/sakshithakare20042004/Tic-Tac-Toe-Game.git

2. **Navigate into the project directory**
cd Tic-Tac-Toe-Game

3. **Open index.html in any modern web browser. No server required!**

## How It Works

The user (X) clicks an empty cell to place their mark.

The computer (O) makes its move automatically after the user.

The game checks after each move for:

A win (3 in a row: horizontal, vertical, or diagonal),

A draw (all cells filled without any win),

Or continues the game.

Restart button is available to start a fresh match immediately.

## Example Gameplay

User clicks top-left — places X.

Computer takes its turn — places O in a strategic spot.

Game continues until one side wins or ends in a draw.

On conclusion, the result is displayed with an option to restart.

## Future Improvements

Implement Minimax algorithm to make the AI unbeatable.

Add two-player (local) mode for User vs User.

Track win/draw statistics and display a scoreboard.

Add animations or sound effects for enhanced UX.

Convert into a Progressive Web App (PWA) for offline play.
