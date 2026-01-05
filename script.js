const left = document.getElementById("left");
const right = document.getElementById("right");
const result = document.getElementById("result");

const startBtn = document.getElementById("startBtn");
const endBtn = document.getElementById("endBtn");

let leftWidth = 300;
let rightWidth = 300;
let playing = false;

startBtn.onclick = () => {
    playing = true;
    leftWidth = 300;
    rightWidth = 300;
    updateUI();
    result.textContent = "";
    startBtn.disabled = true;
    endBtn.disabled = false;
};

endBtn.onclick = endGame;

document.addEventListener("keydown", e => {
    if (!playing) return;

    // ผู้เล่นซ้าย
    if (e.key === "a") {
        leftWidth += 10;
        rightWidth -= 10;
    }

    // ผู้เล่นขวา
    if (e.key === "l") {
        rightWidth += 10;
        leftWidth -= 10;
    }

    checkWin();
    updateUI();
});

function updateUI() {
    left.style.width = leftWidth + "px";
    right.style.width = rightWidth + "px";
}

function checkWin() {
    if (leftWidth >= 600) {
        result.textContent = "🏆 ผู้เล่นซ้ายชนะ!";
        endGame();
    }
    if (rightWidth >= 600) {
        result.textContent = "🏆 ผู้เล่นขวาชนะ!";
        endGame();
    }
}

function endGame() {
    playing = false;
    startBtn.disabled = false;
    endBtn.disabled = true;
}
