const NAMES = { X: "Stars", O: "Moons" };
const ICONS = {
  X: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 1l3.1 7.1 7.7.7-5.8 5.1 1.7 7.6L12 17.5l-6.7 4 1.7-7.6L1.2 8.8l7.7-.7z"/></svg>',
  O: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21 14.5A9.5 9.5 0 1 1 9.5 3a7.5 7.5 0 0 0 11.5 11.5z"/></svg>',
};
const COMPUTER = "O";

const boardEl = document.getElementById("board");
const statusEl = document.getElementById("status");
const modeEl = document.getElementById("mode");

let board, turn, result, timer;
let starter = "X";
let scores = { X: 0, O: 0, draw: 0 };

const cells = Array.from({ length: 9 }, (_, i) => {
  const cell = document.createElement("button");
  cell.type = "button";
  cell.addEventListener("click", () => {
    if (!isComputerTurn()) play(i);
  });
  boardEl.append(cell);
  return cell;
});

const isComputerTurn = () => modeEl.value !== "two" && turn === COMPUTER;

function play(i) {
  if (result || board[i]) return;
  board[i] = turn;
  cells[i].innerHTML = ICONS[turn];
  result = Logic.getResult(board);
  if (result) scores[result.winner || "draw"] += 1;
  else turn = Logic.other(turn);
  render();
  queueComputer();
}

function queueComputer() {
  if (result || !isComputerTurn()) return;
  timer = setTimeout(() => {
    play(modeEl.value === "hard"
      ? Logic.bestMove(board, COMPUTER)
      : Logic.randomMove(board));
  }, 400);
}

function statusText() {
  if (result) return result.winner ? `${NAMES[result.winner]} win!` : "It's a draw";
  if (modeEl.value === "two") return `${NAMES[turn]} to play`;
  return isComputerTurn() ? "Computer is thinking" : "Your turn";
}

function render() {
  cells.forEach((cell, i) => {
    const mark = board[i];
    const won = result?.line?.includes(i);
    cell.className = `cell ${mark || ""} ${won ? "win" : ""}`;
    cell.setAttribute("aria-label",
      `Row ${Math.floor(i / 3) + 1}, column ${(i % 3) + 1}: ${mark ? NAMES[mark] : "empty"}`);
    cell.setAttribute("aria-disabled", String(Boolean(mark || result || isComputerTurn())));
  });
  statusEl.textContent = statusText();
  for (const key in scores) {
    document.getElementById(`score-${key}`).textContent = scores[key];
  }
}

function newGame() {
  clearTimeout(timer);
  board = Array(9).fill(null);
  result = null;
  turn = starter;
  starter = Logic.other(starter); // Take turns going first.
  cells.forEach((cell) => cell.replaceChildren());
  render();
  queueComputer();
}

document.getElementById("new-game").addEventListener("click", newGame);
modeEl.addEventListener("change", () => {
  scores = { X: 0, O: 0, draw: 0 };
  starter = "X";
  newGame();
});

newGame();
