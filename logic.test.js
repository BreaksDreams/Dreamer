const test = require("node:test");
const assert = require("node:assert");
const { getResult, bestMove, emptyCells, other } = require("./logic.js");

const board = (s) => [...s].map((c) => (c === "." ? null : c));

test("detects wins, draws and unfinished games", () => {
  assert.deepEqual(getResult(board("XXXOO....")), { winner: "X", line: [0, 1, 2] });
  assert.deepEqual(getResult(board("X.OXO.O.X")), { winner: "O", line: [2, 4, 6] });
  assert.deepEqual(getResult(board("XOXXOOOXX")), { winner: null, line: null });
  assert.equal(getResult(board("X........")), null);
});

test("takes a win before blocking", () => {
  assert.equal(bestMove(board("OO.XX...."), "O"), 2);
});

test("blocks an immediate threat", () => {
  assert.equal(bestMove(board("XX..O...."), "O"), 2);
});

// Tries every possible sequence of human moves against the computer.
function assertNeverLoses(b, turn, computer) {
  const result = getResult(b);
  if (result) return assert.notEqual(result.winner, other(computer));
  const moves = turn === computer ? [bestMove(b, computer)] : emptyCells(b);
  for (const i of moves) {
    const next = b.slice();
    next[i] = turn;
    assertNeverLoses(next, other(turn), computer);
  }
}

test("hard computer never loses, going first or second", () => {
  assertNeverLoses(board("........."), "X", "O");
  assertNeverLoses(board("........."), "X", "X");
});
