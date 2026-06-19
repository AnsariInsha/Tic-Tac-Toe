const boxes = document.querySelectorAll(".box");
const winnerText = document.querySelector(".winner b");

const undoBtn = document.getElementById("undoBtn");
const resetBtn = document.getElementById("resetBtn");
const newGameBtn = document.getElementById("newGameBtn");

const bar1 = document.getElementById("bar1");
const bar4 = document.getElementById("bar4");

let turnX = true;
let gameActive = true;
let moves = [];

const winPatterns = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6]
];

// ======================
// TURN DISPLAY
// ======================
function updateTurnDisplay() {
  const currentPlayer = turnX ? "X" : "O";

  bar1.textContent = currentPlayer;
  bar4.textContent = `You are ${currentPlayer}`;
}

// ======================
// WIN CHECK
// ======================
function checkWinner() {
  for (let pattern of winPatterns) {
    let a = boxes[pattern[0]].textContent;
    let b = boxes[pattern[1]].textContent;
    let c = boxes[pattern[2]].textContent;

    if (a !== "" && a === b && b === c) {
      winnerText.textContent = `Winner : ${a} wins 🎉`;
      gameActive = false;
      return true;
    }
  }

  const isDraw = [...boxes].every(box => box.textContent !== "");

  if (isDraw) {
    winnerText.textContent = "Match Draw 🤝";
    gameActive = false;
    return true;
  }

  return false;
}

// ======================
// BOX CLICK
// ======================
boxes.forEach((box, index) => {
  box.addEventListener("click", () => {
    if (!gameActive || box.textContent !== "") return;

    box.textContent = turnX ? "X" : "O";

    moves.push(index);

    if (!checkWinner()) {
      turnX = !turnX;
      updateTurnDisplay();
    }
  });
});

// ======================
// RESET GAME
// ======================
function resetGame() {
  boxes.forEach(box => {
    box.textContent = "";
  });

  moves = [];
  turnX = true;
  gameActive = true;

  winnerText.textContent = "";

  updateTurnDisplay();
}

// ======================
// UNDO MOVE
// ======================
function undoMove() {
  if (moves.length === 0) return;

  const lastIndex = moves.pop();

  boxes[lastIndex].textContent = "";

  turnX = !turnX;
  gameActive = true;

  winnerText.textContent = "";

  updateTurnDisplay();
}

// ======================
// BUTTON EVENTS
// ======================
undoBtn.addEventListener("click", undoMove);
resetBtn.addEventListener("click", resetGame);
newGameBtn.addEventListener("click", resetGame);

// ======================
// INITIAL SETUP
// ======================
winnerText.textContent = "";
updateTurnDisplay();