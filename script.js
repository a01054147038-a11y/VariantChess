
const board = document.getElementById("chessboard");

for (let row = 0; row < 10; row++) {
  for (let col = 0; col < 10; col++) {
    const square = document.createElement("div");

    square.classList.add("square");
    square.classList.add(
      (row + col) % 2 === 0 ? "light" : "dark"
    );

    square.dataset.row = row;
    square.dataset.col = col;

    board.appendChild(square);
  }
}

function startGame() {
  document.getElementById("start-screen").hidden = true;
  document.getElementById("game-screen").hidden = false;
}

function openBook() {
  alert("기물 도감은 준비 중입니다!");
}

function openSettings() {
  alert("설정은 준비 중입니다!");
}
