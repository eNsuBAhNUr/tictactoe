const cells = document.querySelectorAll('.cell');
const status = document.getElementById('status');
const resetBtn = document.getElementById('resetBtn');
const xStreakSpan = document.getElementById('xStreak');
const oStreakSpan = document.getElementById('oStreak');

const twoPlayerBtn = document.getElementById('twoPlayerBtn');
const aiBtn = document.getElementById('aiBtn');
const modeSelection = document.getElementById('mode-selection');
const gameDiv = document.getElementById('game');
const scoresDiv = document.getElementById('scores');

let board = ['', '', '', '', '', '', '', '', ''];
let currentPlayer = 'X';
let gameActive = true;
let streaks = { X: 0, O: 0 };
let vsAI = false;

// Winning conditions
const winningConditions = [
  [0,1,2],[3,4,5],[6,7,8],
  [0,3,6],[1,4,7],[2,5,8],
  [0,4,8],[2,4,6]
];

// Mode selection
twoPlayerBtn.addEventListener('click', () => startGame(false));
aiBtn.addEventListener('click', () => startGame(true));

function startGame(aiMode) {
  vsAI = aiMode;
  modeSelection.style.display = 'none';
  gameDiv.style.display = 'grid';
  scoresDiv.style.display = 'flex';
  resetBtn.style.display = 'inline-block';
  status.textContent = `Player ${currentPlayer}'s turn`;
}

// Handle cell click
function handleCellClick(e) {
  const index = e.target.getAttribute('data-index');
  if (board[index] !== '' || !gameActive) return;

  makeMove(index, currentPlayer);
  if(gameActive && vsAI && currentPlayer === 'O') {
    aiMove();
  }
}

function makeMove(index, player) {
  board[index] = player;
  cells[index].textContent = player;
  cells[index].classList.add(player.toLowerCase());
  checkWinner();
  if(gameActive) {
    currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
    status.textContent = `Player ${currentPlayer}'s turn`;
  }
}

// AI move (simple random)
function aiMove() {
  const emptyCells = board.map((v,i)=>v===''?i:null).filter(v=>v!==null);
  if(emptyCells.length===0) return;
  const randIndex = emptyCells[Math.floor(Math.random()*emptyCells.length)];
  setTimeout(()=> makeMove(randIndex,'O'), 500);
}

// Check winner or draw
function checkWinner() {
  let roundWon = false;
  for (let condition of winningConditions) {
    const [a,b,c] = condition;
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      roundWon = true;
      break;
    }
  }

  if (roundWon) {
    status.textContent = `Player ${currentPlayer} wins! 🎉`;
    gameActive = false;
    streaks[currentPlayer]++;
    updateStreaks();
    animateWin();
    return;
  }

  if (!board.includes('')) {
    status.textContent = "It's a draw! 🤝";
    gameActive = false;
  }
}

// Reset game
function resetGame() {
  board = ['', '', '', '', '', '', '', '', ''];
  currentPlayer = 'X';
  gameActive = true;
  status.textContent = `Player ${currentPlayer}'s turn`;
  cells.forEach(cell => cell.textContent = '', cell.classList.remove('x','o','win-cell'));
}

function updateStreaks() {
  xStreakSpan.textContent = streaks.X;
  oStreakSpan.textContent = streaks.O;
}

function animateWin() {
  for (let condition of winningConditions) {
    const [a,b,c] = condition;
    if(board[a] && board[a]===board[b] && board[a]===board[c]) {
      [a,b,c].forEach(i=>cells[i].classList.add('win-cell'));
      break;
    }
  }
}

// Winning animation style
const style = document.createElement('style');
style.innerHTML = `
  .win-cell { animation: winFlash 0.8s ease-in-out infinite alternate; }
  @keyframes winFlash { from { background-color:#fff } to { background-color:#ffe066 } }
`;
document.head.appendChild(style);

cells.forEach(cell => cell.addEventListener('click', handleCellClick));
resetBtn.addEventListener('click', resetGame);
