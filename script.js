//your JS code here. If required.
let player1 = "";
let player2 = "";
let currentPlayer = 1; // 1 = player1 (X), 2 = player2 (O)
let gameOver = false;

const messageDiv = document.querySelector(".message");
const boardDiv = document.getElementById("board");
const submitBtn = document.getElementById("submit");

submitBtn.addEventListener("click", function() {
  player1 = document.getElementById("player-1").value.trim();
  player2 = document.getElementById("player-2").value.trim();

  if (!player1 || !player2) {
    messageDiv.textContent = "Please enter both names";
    return;
  }

  // Input hide karo, board dikhao
  document.getElementById("player-input").style.display = "none";
  boardDiv.style.display = "grid";

  messageDiv.textContent = player1 + ", you're up";
});

const winPatterns = [
  [1, 2, 3], [4, 5, 6], [7, 8, 9], // rows
  [1, 4, 7], [2, 5, 8], [3, 6, 9], // cols
  [1, 5, 9], [3, 5, 7] // diagonals
];

function checkWinner() {
  for (let pattern of winPatterns) {
    let a = document.getElementById(pattern[0]).textContent;
    let b = document.getElementById(pattern[1]).textContent;
    let c = document.getElementById(pattern[2]).textContent;

    if (a !== "" && a === b && b === c) {
      return true;
    }
  }
  return false;
}

function checkDraw() {
  for (let i = 1; i <= 9; i++) {
    if (document.getElementById(i).textContent === "") {
      return false;
    }
  }
  return true;
}

for (let i = 1; i <= 9; i++) {
  document.getElementById(i).addEventListener("click", function() {
    if (gameOver) return;
    if (this.textContent !== "") return;
    if (!player1) return;

    if (currentPlayer === 1) {
      this.textContent = "x";
      if (checkWinner()) {
        messageDiv.textContent = player1 + " congratulations you won!";
        gameOver = true;
        return;
      }
      if (checkDraw()) {
        messageDiv.textContent = "It's a draw!";
        gameOver = true;
        return;
      }
      currentPlayer = 2;
      messageDiv.textContent = player2 + ", you're up";
    } else {
      this.textContent = "o";
      if (checkWinner()) {
        messageDiv.textContent = player2 + " congratulations you won!";
        gameOver = true;
        return;
      }
      if (checkDraw()) {
        messageDiv.textContent = "It's a draw!";
        gameOver = true;
        return;
      }
      currentPlayer = 1;
      messageDiv.textContent = player1 + ", you're up";
    }
  });
}