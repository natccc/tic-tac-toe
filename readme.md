# Tic Tac Toe

A browser-based **Tic Tac Toe** game built with **HTML, CSS, and JavaScript**.  
This project follows the **factory function** and **module pattern** approach to keep global code minimal and the logic organized.

---
## Demo
![Demo](./demo.gif)
---

##  How It Works
1. **Gameboard (`GameBoard`)**  
   - Stores a 3×3 array of `Cell` objects.  
   - Provides methods to drop tokens, check winners, and reset the board.  

2. **Cell (`Cell`)**  
   - Simple factory that holds a value (`null`, `"X"`, or `"O"`) with getter/setter methods.  

3. **Game controller (`GameController`)**  
   - Manages players, turn switching, and win/draw detection.  
   - Ensures players can’t overwrite an occupied cell.  

4. **Screen controller (`ScreenController`)**  
   - Renders the board to the page.  
   - Updates the turn message (`"Alice's turn..."`, `"Bob wins!"`, `"It’s a draw!"`).  
   - Attaches event listeners for moves and restart logic.  

5. **Start screen (`StartScreen`)**  
   - Collects player names from a simple form before launching the game.  

---
## Lessons Learned
- Practicing **factory functions** and **IIFE modules** to structure JavaScript.  
- Keeping logic separated by responsibility (gameboard vs controller vs display).  
- DOM manipulation for rendering dynamic game state.  

---

Built as part of [The Odin Project](https://www.theodinproject.com/lessons/node-path-javascript-tic-tac-toe) curriculum.  