function GameBoard() {
  const rows = 3;
  const columns = 3;
  const board = [];

  for (let i = 0; i < rows; i++) {
    board[i] = [];
    for (let j = 0; j < columns; j++) {
      board[i].push(Cell());
    }
  }

  const getBoard = () => board;

  const dropToken = (row, column, player) => {
    if (!board[row][column].getValue()) {
      board[row][column].addToken(player);
    }
  };

  const checkWinner = (row, col, token) => {
    const directions = [
      [0, 1], //right
      [1, 0], //down
      [1, 1], // down-right
      [1, -1], //down-left
    ];

    const inBounds = (r, c) => r >= 0 && r < 3 && c >= 0 && c < 3;

    const countOneWay = (dr, dc) => {
      let count = 0,
        rr = dr + row,
        cc = dc + col;
      while (inBounds(rr, cc) && board[rr][cc].getValue() === token) {
        count++;
        rr += dr;
        cc += dc;
      }
      return count;
    };

    for (const [dr, dc] of directions) {
      const total = 1 + countOneWay(dr, dc) + countOneWay(-dr, -dc);
      if (total === 3) return true;
    }
    return false;
  };


  const isDraw = () =>
    board.every((row) => row.every((cell) => cell.getValue() !== null));

  const reset = () => {
    for (let i = 0; i < rows; i++) {
      board[i] = [];
      for (let j = 0; j < columns; j++) {
        board[i].push(Cell());
      }
    }
  };

  return { getBoard, dropToken, checkWinner, isDraw, reset };
}

function Cell() {
  let value = null;
  const addToken = (player) => {
    value = player;
  };
  const getValue = () => value;
  return { addToken, getValue };
}

function GameController(
  playerOneName = "Player One",
  playerTwoName = "Player Two"
) {
  const board = GameBoard();
  const players = [
    { name: playerOneName, token: "X" },
    { name: playerTwoName, token: "O" },
  ];
  let activePlayer = players[0];
  const switchPlayerTurn = () => {
    activePlayer = activePlayer === players[0] ? players[1] : players[0];
  };
  const getActivePlayer = () => activePlayer;

  const playRound = (row, column) => {
    board.dropToken(row, column, getActivePlayer().token);

    if (board.checkWinner(row, column, getActivePlayer().token)) {
      return { status: "win", winner: getActivePlayer().name };
    }

    if (board.isDraw()) {
      return { status: "draw" };
    }

    switchPlayerTurn();
    return { status: "next", player: getActivePlayer().name };
  };

  const reset = () => {
    board.reset();
    activePlayer = players[0];
  };
  return {
    playRound,
    getActivePlayer,
    getBoard: board.getBoard,
    reset,
  };
}

function ScreenController(playerOneName, playerTwoName) {
  const game = GameController(playerOneName, playerTwoName);
  const statusText = document.querySelector(".status");
  const boardDiv = document.querySelector(".board");
  const restartBtn = document.querySelector("#restart-btn");
  statusText.textContent = `${game.getActivePlayer().name}'s turn...`;

  const updateScreen = () => {
    boardDiv.textContent = "";
    const board = game.getBoard();

    board.forEach((row, rowIndex) => {
      row.forEach((cell, colIndex) => {
        const cellButton = document.createElement("button");
        cellButton.classList.add("cell");
        cellButton.dataset.row = rowIndex;
        cellButton.dataset.col = colIndex;
        cellButton.textContent = cell.getValue();
        boardDiv.appendChild(cellButton);
      });
    });
  };

  const handleClick = (e) => {
    if (e.target.textContent) return;
    const selectedRow = Number(e.target.dataset.row);
    const selectedCol = Number(e.target.dataset.col);
    const result = game.playRound(selectedRow, selectedCol);
    if (result.status === "win") {
      statusText.textContent = `${result.winner} wins! 🎉`;
      boardDiv.removeEventListener("click", handleClick);
    }

    if (result.status === "draw") {
      statusText.textContent = "It's a draw! 🤝";
      boardDiv.removeEventListener("click", handleClick);
    }

    if (result.status === "next")
      statusText.textContent = `${result.player}'s turn...`;

    updateScreen();
  };

  boardDiv.addEventListener("click", handleClick);

  restartBtn.addEventListener("click", () => {
    game.reset();
    updateScreen();
    statusText.textContent = `${game.getActivePlayer().name}'s turn...`;
    boardDiv.addEventListener("click", handleClick);
  });

  updateScreen();
}

function StartScreen(onStart) {
  const form = document.querySelector("form");
  const p1 = document.querySelector("#p1");
  const p2 = document.querySelector("#p2");

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const name1 = p1.value.trim() || "Player One";
    const name2 = p2.value.trim() || "Player Two";
    onStart(name1, name2);
  });
}
const hide = (el) => el.classList.add("hidden");
const show = (el) => el.classList.remove("hidden");

(function App() {
  const startView = document.querySelector("#start");
  const gameView = document.querySelector("#game");
  const backBtn = document.querySelector("#back-btn");

  StartScreen((name1, name2) => {
    hide(startView);
    show(gameView);
    ScreenController(name1, name2);
  });

  backBtn.addEventListener("click", () => {
    show(startView);
    hide(gameView);
  });
})();
