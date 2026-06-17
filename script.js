const {
  COLS,
  ROWS,
  createEmptyBoard,
  createPiece,
  canMove,
  tryMove,
  tryRotate,
  lockPieceToBoard,
  clearLines,
  calculateScore,
} = TetrisLogic;

const DROP_INTERVAL = 800;

const boardElement = document.getElementById("game-board");
const scoreElement = document.getElementById("score");
const gameStatusElement = document.getElementById("game-status");
const startBtn = document.getElementById("start-btn");
const restartBtn = document.getElementById("restart-btn");

const cells = [];
let score = 0;
let currentPiece = null;
let dropTimer = null;
let isPlaying = false;
let isGameOver = false;

const board = createEmptyBoard();

function initBoard() {
  for (let i = 0; i < ROWS * COLS; i++) {
    const cell = document.createElement("div");
    cell.className = "cell";
    boardElement.appendChild(cell);
    cells.push(cell);
  }
}

function getCell(row, col) {
  if (row < 0 || row >= ROWS || col < 0 || col >= COLS) {
    return null;
  }
  return cells[row * COLS + col];
}

function lockPiece() {
  if (!currentPiece) {
    return;
  }

  lockPieceToBoard(currentPiece, board);
}

function applyLineClearScore() {
  const linesCleared = clearLines(board);

  if (linesCleared > 0) {
    score += calculateScore(linesCleared);
    updateScoreDisplay();
  }
}

function spawnPiece() {
  currentPiece = createPiece();

  if (!canMove(currentPiece, 0, 0, board)) {
    currentPiece = null;
    setGameOver();
    return false;
  }

  return true;
}

function settleAfterLock() {
  lockPiece();
  applyLineClearScore();
  spawnPiece();
}

function advanceDrop() {
  if (!currentPiece) {
    return;
  }

  if (tryMove(currentPiece, 0, 1, board)) {
    return;
  }

  settleAfterLock();
}

function hardDrop() {
  if (!currentPiece) {
    return;
  }

  while (tryMove(currentPiece, 0, 1, board)) {}

  settleAfterLock();
}

function handleKeyDown(event) {
  if (!isPlaying || !currentPiece || isGameOver) {
    return;
  }

  let moved = false;

  switch (event.code) {
    case "ArrowLeft":
      event.preventDefault();
      moved = tryMove(currentPiece, -1, 0, board);
      break;
    case "ArrowRight":
      event.preventDefault();
      moved = tryMove(currentPiece, 1, 0, board);
      break;
    case "ArrowDown":
      event.preventDefault();
      advanceDrop();
      moved = true;
      break;
    case "ArrowUp":
      event.preventDefault();
      moved = tryRotate(currentPiece, board);
      break;
    case "Space":
      event.preventDefault();
      hardDrop();
      moved = true;
      break;
    default:
      return;
  }

  if (moved) {
    renderBoard();
  }
}

function setupControls() {
  document.addEventListener("keydown", handleKeyDown);
}

function tick() {
  advanceDrop();
  renderBoard();
}

function startGame() {
  if (isPlaying || isGameOver) {
    return;
  }

  isPlaying = true;
  dropTimer = setInterval(tick, DROP_INTERVAL);
}

function stopGame() {
  isPlaying = false;

  if (dropTimer) {
    clearInterval(dropTimer);
    dropTimer = null;
  }
}

function setGameOver() {
  isGameOver = true;
  stopGame();
  gameStatusElement.textContent = "게임 오버";
  gameStatusElement.hidden = false;
}

function drawPiece() {
  if (!currentPiece) {
    return;
  }

  const { shape, color, row, col } = currentPiece;

  for (let r = 0; r < shape.length; r++) {
    for (let c = 0; c < shape[r].length; c++) {
      if (!shape[r][c]) {
        continue;
      }

      const cell = getCell(row + r, col + c);
      if (cell) {
        cell.className = "cell filled";
        cell.classList.add(color);
      }
    }
  }
}

function renderBoard() {
  for (let row = 0; row < ROWS; row++) {
    for (let col = 0; col < COLS; col++) {
      const cell = getCell(row, col);
      cell.className = "cell";

      if (board[row][col]) {
        cell.classList.add("filled", board[row][col]);
      }
    }
  }

  drawPiece();
}

function updateScoreDisplay() {
  scoreElement.textContent = score;
}

function updateGameStatus() {
  gameStatusElement.hidden = !isGameOver;
  gameStatusElement.textContent = isGameOver ? "게임 오버" : "";
}

function resetGame() {
  stopGame();
  isGameOver = false;
  score = 0;

  for (let row = 0; row < ROWS; row++) {
    for (let col = 0; col < COLS; col++) {
      board[row][col] = null;
    }
  }

  currentPiece = createPiece();
  updateScoreDisplay();
  updateGameStatus();
  renderBoard();
}

startBtn.addEventListener("click", () => {
  startGame();
});

restartBtn.addEventListener("click", () => {
  resetGame();
  startGame();
});

initBoard();
setupControls();
currentPiece = createPiece();
updateScoreDisplay();
updateGameStatus();
renderBoard();
