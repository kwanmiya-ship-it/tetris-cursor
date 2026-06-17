import { createRequire } from "node:module";
import { test } from "node:test";
import assert from "node:assert/strict";

const require = createRequire(import.meta.url);
const {
  COLS,
  ROWS,
  PIECES,
  createEmptyBoard,
  createPiece,
  canMove,
  tryMove,
  rotateMatrix,
  tryRotate,
  lockPieceToBoard,
  hardDrop,
  clearLines,
  calculateScore,
  canSpawn,
} = require("../game-logic.js");

test("TC-101: 빈 보드에서 O 블록 스폰 가능", () => {
  const board = createEmptyBoard();
  const piece = createPiece("O");
  assert.equal(canMove(piece, 0, 0, board), true);
  assert.equal(piece.col, 4);
});

test("TC-102: 왼쪽 벽 충돌 시 이동 불가", () => {
  const board = createEmptyBoard();
  const piece = createPiece("O");
  piece.col = 0;
  assert.equal(canMove(piece, -1, 0, board), false);
});

test("TC-103: 오른쪽 벽 충돌 시 이동 불가", () => {
  const board = createEmptyBoard();
  const piece = createPiece("O");
  piece.col = 8;
  assert.equal(canMove(piece, 1, 0, board), false);
});

test("TC-104: 바닥 충돌 시 이동 불가", () => {
  const board = createEmptyBoard();
  const piece = createPiece("O");
  piece.row = 18;
  assert.equal(canMove(piece, 0, 1, board), false);
});

test("TC-105: 고정 블록과 충돌 시 이동 불가", () => {
  const board = createEmptyBoard();
  board[19][4] = "piece-i";
  board[19][5] = "piece-i";

  const piece = createPiece("O");
  piece.row = 17;
  piece.col = 4;
  assert.equal(canMove(piece, 0, 1, board), false);
});

test("TC-106: 보드 위쪽(row < 0)은 matrix 검사 생략", () => {
  const board = createEmptyBoard();
  const piece = createPiece("T");
  piece.row = -1;
  piece.col = 3;
  assert.equal(canMove(piece, 0, 0, board), true);
});

test("TC-201: tryMove 좌측 이동 성공", () => {
  const board = createEmptyBoard();
  const piece = createPiece("O");
  piece.col = 5;
  assert.equal(tryMove(piece, -1, 0, board), true);
  assert.equal(piece.col, 4);
});

test("TC-202: tryMove 좌측 이동 실패 시 위치 유지", () => {
  const board = createEmptyBoard();
  const piece = createPiece("O");
  piece.col = 0;
  assert.equal(tryMove(piece, -1, 0, board), false);
  assert.equal(piece.col, 0);
});

test("TC-203: T블록 회전 성공", () => {
  const board = createEmptyBoard();
  const piece = createPiece("T");
  const before = JSON.stringify(piece.shape);
  assert.equal(tryRotate(piece, board), true);
  assert.notEqual(JSON.stringify(piece.shape), before);
});

test("TC-204: 회전 충돌 시 취소 (바닥 근처 I블록)", () => {
  const board = createEmptyBoard();
  const piece = createPiece("I");
  piece.row = 19;
  piece.col = 6;

  const before = JSON.stringify(piece.shape);
  assert.equal(tryRotate(piece, board), false);
  assert.equal(JSON.stringify(piece.shape), before);
});

test("TC-301: hardDrop 시 바닥까지 고정", () => {
  const board = createEmptyBoard();
  const piece = createPiece("O");
  piece.row = 0;
  hardDrop(piece, board);
  assert.equal(board[18][4], "piece-o");
  assert.equal(board[18][5], "piece-o");
  assert.equal(board[19][4], "piece-o");
  assert.equal(board[19][5], "piece-o");
});

test("TC-401: createPiece shape는 PIECES 원본과 독립", () => {
  const piece = createPiece("I");
  piece.shape[0][0] = 0;
  assert.equal(PIECES.I.shape[0][0], 1);
});

test("TC-402: O블록 4회 회전 시 원래 모양", () => {
  const original = PIECES.O.shape;
  let shape = original.map((row) => [...row]);
  for (let i = 0; i < 4; i++) {
    shape = rotateMatrix(shape);
  }
  assert.deepEqual(shape, original);
});

test("보드 크기 상수", () => {
  assert.equal(COLS, 10);
  assert.equal(ROWS, 20);
});

test("TC-501: 한 줄 삭제", () => {
  const board = createEmptyBoard();
  for (let col = 0; col < COLS; col++) {
    board[19][col] = "piece-i";
  }

  assert.equal(clearLines(board), 1);
  assert.equal(board[19].every((cell) => cell === null), true);
  assert.equal(board[18].every((cell) => cell === null), true);
});

test("TC-502: 여러 줄 동시 삭제", () => {
  const board = createEmptyBoard();
  for (let row = 18; row < 20; row++) {
    for (let col = 0; col < COLS; col++) {
      board[row][col] = "piece-o";
    }
  }

  assert.equal(clearLines(board), 2);
  assert.equal(board[18].every((cell) => cell === null), true);
  assert.equal(board[19].every((cell) => cell === null), true);
});

test("TC-503: 점수 계산", () => {
  assert.equal(calculateScore(1), 100);
  assert.equal(calculateScore(2), 300);
  assert.equal(calculateScore(3), 500);
  assert.equal(calculateScore(4), 800);
  assert.equal(calculateScore(0), 0);
});

test("TC-504: 스폰 불가 시 게임 오버 조건", () => {
  const board = createEmptyBoard();

  for (let col = 0; col < COLS; col++) {
    board[0][col] = "piece-z";
  }

  assert.equal(canSpawn(board), false);
});
