
const board = document.getElementById("board");
const message = document.getElementById("message");

let alfil = { row: 4, col: 3 };

function getMoves() {
  const moves = [];

  for (const dr of [-2, 2]) {
    for (const dc of [-2, 2]) {
      const row = alfil.row + dr;
      const col = alfil.col + dc;

      if (row >= 0 && row < 8 && col >= 0 && col < 8) {
        moves.push({ row, col });
      }
    }
  }

  return moves;
}

function renderBoard() {
  board.innerHTML = "";

  const moves = getMoves();

  for (let row = 0; row < 8; row++) {
    for (let col = 0; col < 8; col++) {
      const square = document.createElement("button");

      square.className =
        "square " + ((row + col) % 2 === 0 ? "light" : "dark");

      const isAlfil =
        row === alfil.row && col === alfil.col;

      const isTarget = moves.some(
        move => move.row === row && move.col === col
      );

      if (isAlfil) {
        square.textContent = "A";
        square.classList.add("alfil");
      } else if (isTarget) {
        square.textContent = "●";
        square.classList.add("target");
      }

      square.addEventListener("click", () => {
        if (isTarget) {
          alfil = { row, col };
          message.textContent = "Alfil 이동 완료!";
          renderBoard();
        } else if (isAlfil) {
          message.textContent = "Alfil 선택됨! 초록색 칸으로 이동 가능!";
        }
      });

      board.appendChild(square);
    }
  }
}

document.getElementById("createRoom").onclick = () => {
  alert("방 만들기 기능은 준비 중입니다!");
};

document.getElementById("joinRoom").onclick = () => {
  alert("방 참가 기능은 준비 중입니다!");
};

renderBoard();
