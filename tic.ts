const cells = document.querySelectorAll(".cell") as NodeListOf<HTMLDivElement>;
const statusText = document.getElementById("status") as HTMLHeadingElement;
const restartBtn = document.getElementById("restart") as HTMLButtonElement;

let currentPlayer: string = "X";
let gameActive: boolean = true;

const winPatterns: number[][] = [
[0,1,2],
[3,4,5],
[6,7,8],
[0,3,6],
[1,4,7],
[2,5,8],
[0,4,8],
[2,4,6]
];

cells.forEach((cell, index) => {
cell.addEventListener("click", () => handleClick(cell, index));
});

function handleClick(cell: HTMLDivElement, index: number): void {

if(cell.textContent !== "" || !gameActive) return;

cell.textContent = currentPlayer;

if(checkWinner()){
statusText.textContent = `Player ${currentPlayer} Wins!`;
gameActive = false;
return;
}

if(checkDraw()){
statusText.textContent = "Game Draw!";
gameActive = false;
return;
}

currentPlayer = currentPlayer === "X" ? "O" : "X";
statusText.textContent = `Player ${currentPlayer} Turn`;

}

function checkWinner(): boolean {

return winPatterns.some(pattern => {

const [a,b,c] = pattern;

return (
cells[a].textContent !== "" &&
cells[a].textContent === cells[b].textContent &&
cells[a].textContent === cells[c].textContent
);

});

}

function checkDraw(): boolean {

return Array.from(cells).every(cell => cell.textContent !== "");

}

restartBtn.addEventListener("click", restartGame);

function restartGame(): void {

cells.forEach(cell => cell.textContent = "");

currentPlayer = "X";
gameActive = true;

statusText.textContent = "Player X Turn";

}