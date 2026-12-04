
const board = document.getElementById("chessboard");

for (let row = 0; row < 10; row++) {
  for (let col = 0; col < 10; col++) {
    const square = document.createElement("div");

    square.classList.add("square");

    if ((row + col) % 2 === 0) {
      square.classList.add("light");
    } else {
      square.classList.add("dark");
    }

    square.dataset.row = row;
    square.dataset.col = col;

    board.appendChild(square);
  }
}
