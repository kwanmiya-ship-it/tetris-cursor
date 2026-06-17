const TetrisLogic = (() => {
  const COLS = 10;
  const ROWS = 20;

  const PIECES = {
    I: { shape: [[1, 1, 1, 1]], color: "piece-i" },
    O: { shape: [[1, 1], [1, 1]], color: "piece-o" },
    T: { shape: [[0, 1, 0], [1, 1, 1]], color: "piece-t" },
    S: { shape: [[0, 1, 1], [1, 1, 0]], color: "piece-s" },
    Z: { shape: [[1, 1, 0], [0, 1, 1]], color: "piece-z" },
    J: { shape: [[1, 0, 0], [1, 1, 1]], color: "piece-j" },
    L: { shape: [[0, 0, 1], [1, 1, 1]], color: "piece-l" },
  };

  function createEmptyBoard() {
    return Array.from({ length: ROWS }, () => Array(COLS).fill(null));
  }

  function createPiece(type) {
    const types = Object.keys(PIECES);
    const pieceType = type || types[Math.floor(Math.random() * types.length)];
    const { shape, color } = PIECES[pieceType];

    return {
      type: pieceType,
      shape: shape.map((row) => [...row]),
      color,
      row: 0,
      col: Math.floor((COLS - shape[0].length) / 2),
    };
  }

  function canMove(piece, dx, dy, matrix) {
    const { shape, row, col } = piece;
    const newRow = row + dy;
    const newCol = col + dx;

    for (let r = 0; r < shape.length; r++) {
      for (let c = 0; c < shape[r].length; c++) {
        if (!shape[r][c]) {
          continue;
        }

        const boardRow = newRow + r;
        const boardCol = newCol + c;

        if (boardCol < 0 || boardCol >= COLS || boardRow >= ROWS) {
          return false;
        }

        if (boardRow >= 0 && matrix[boardRow][boardCol]) {
          return false;
        }
      }
    }

    return true;
  }

  function tryMove(piece, dx, dy, matrix) {
    if (!canMove(piece, dx, dy, matrix)) {
      return false;
    }

    piece.row += dy;
    piece.col += dx;
    return true;
  }

  function rotateMatrix(shape) {
    const rows = shape.length;
    const cols = shape[0].length;
    const rotated = Array.from({ length: cols }, () => Array(rows).fill(0));

    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        rotated[c][rows - 1 - r] = shape[r][c];
      }
    }

    return rotated;
  }

  function tryRotate(piece, matrix) {
    const rotatedShape = rotateMatrix(piece.shape);
    const rotatedPiece = {
      shape: rotatedShape,
      row: piece.row,
      col: piece.col,
    };

    if (!canMove(rotatedPiece, 0, 0, matrix)) {
      return false;
    }

    piece.shape = rotatedShape;
    return true;
  }

  function lockPieceToBoard(piece, board) {
    const { shape, color, row, col } = piece;

    for (let r = 0; r < shape.length; r++) {
      for (let c = 0; c < shape[r].length; c++) {
        if (!shape[r][c]) {
          continue;
        }

        const boardRow = row + r;
        const boardCol = col + c;

        if (boardRow >= 0 && boardRow < ROWS && boardCol >= 0 && boardCol < COLS) {
          board[boardRow][boardCol] = color;
        }
      }
    }
  }

  function hardDrop(piece, board) {
    while (tryMove(piece, 0, 1, board)) {}
    lockPieceToBoard(piece, board);
  }

  const SCORE_TABLE = {
    1: 100,
    2: 300,
    3: 500,
    4: 800,
  };

  function isRowFull(row) {
    return row.every((cell) => cell !== null);
  }

  function clearLines(board) {
    let linesCleared = 0;

    for (let row = ROWS - 1; row >= 0; row--) {
      if (!isRowFull(board[row])) {
        continue;
      }

      board.splice(row, 1);
      board.unshift(Array(COLS).fill(null));
      linesCleared++;
      row++;
    }

    return linesCleared;
  }

  function calculateScore(linesCleared) {
    return SCORE_TABLE[linesCleared] || 0;
  }

  function canSpawn(board) {
    const piece = createPiece("O");
    return canMove(piece, 0, 0, board);
  }

  return {
    COLS,
    ROWS,
    PIECES,
    SCORE_TABLE,
    createEmptyBoard,
    createPiece,
    canMove,
    tryMove,
    rotateMatrix,
    tryRotate,
    lockPieceToBoard,
    hardDrop,
    isRowFull,
    clearLines,
    calculateScore,
    canSpawn,
  };
})();

if (typeof module !== "undefined" && module.exports) {
  module.exports = TetrisLogic;
}

if (typeof window !== "undefined") {
  window.TetrisLogic = TetrisLogic;
}
