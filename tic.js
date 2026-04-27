var cells = document.querySelectorAll(".cell");
var statusText = document.getElementById("status");
var restartBtn = document.getElementById("restart");
var currentPlayer = "X";
var gameActive = true;
var winPatterns = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
];
cells.forEach(function (cell, index) {
    cell.addEventListener("click", function () { return handleClick(cell, index); });
});
function handleClick(cell, index) {
    if (cell.textContent !== "" || !gameActive)
        return;
    cell.textContent = currentPlayer;
    if (checkWinner()) {
        statusText.textContent = "Player ".concat(currentPlayer, " Wins!");
        gameActive = false;
        return;
    }
    if (checkDraw()) {
        statusText.textContent = "Game Draw!";
        gameActive = false;
        return;
    }
    currentPlayer = currentPlayer === "X" ? "O" : "X";
    statusText.textContent = "Player ".concat(currentPlayer, " Turn");
}
function checkWinner() {
    return winPatterns.some(function (pattern) {
        var a = pattern[0], b = pattern[1], c = pattern[2];
        return (cells[a].textContent !== "" &&
            cells[a].textContent === cells[b].textContent &&
            cells[a].textContent === cells[c].textContent);
    });
}
function checkDraw() {
    return Array.from(cells).every(function (cell) { return cell.textContent !== ""; });
}
restartBtn.addEventListener("click", restartGame);
function restartGame() {
    cells.forEach(function (cell) { return cell.textContent = ""; });
    currentPlayer = "X";
    gameActive = true;
    statusText.textContent = "Player X Turn";
}
