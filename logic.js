// Game rules and computer player. No DOM code, so it can be tested in Node.
(function (root) {
  const LINES = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8],
    [0, 3, 6], [1, 4, 7], [2, 5, 8],
    [0, 4, 8], [2, 4, 6],
  ];

  const other = (player) => (player === "X" ? "O" : "X");

  const emptyCells = (board) =>
    board.flatMap((cell, i) => (cell === null ? [i] : []));

  // Returns { winner, line } for a win, { winner: null, line: null } for a
  // draw, or null while the game is still going.
  function getResult(board) {
    for (const line of LINES) {
      const [a, b, c] = line;
      if (board[a] && board[a] === board[b] && board[a] === board[c]) {
        return { winner: board[a], line };
      }
    }
    return emptyCells(board).length ? null : { winner: null, line: null };
  }

  // Minimax. Depth makes the computer prefer quick wins and slow losses.
  function score(board, turn, me, depth) {
    const result = getResult(board);
    if (result) {
      if (!result.winner) return 0;
      return result.winner === me ? 10 - depth : depth - 10;
    }
    const scores = emptyCells(board).map((i) => {
      board[i] = turn;
      const s = score(board, other(turn), me, depth + 1);
      board[i] = null;
      return s;
    });
    return turn === me ? Math.max(...scores) : Math.min(...scores);
  }

  function bestMove(board, me) {
    const copy = board.slice();
    let best = -Infinity;
    let move = null;
    for (const i of emptyCells(copy)) {
      copy[i] = me;
      const s = score(copy, other(me), me, 1);
      copy[i] = null;
      if (s > best) {
        best = s;
        move = i;
      }
    }
    return move;
  }

  function randomMove(board) {
    const cells = emptyCells(board);
    return cells[Math.floor(Math.random() * cells.length)];
  }

  const api = { getResult, bestMove, randomMove, emptyCells, other };
  if (typeof module !== "undefined") module.exports = api;
  else root.Logic = api;
})(globalThis);
