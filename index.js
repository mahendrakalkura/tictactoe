let board = ['', '', '', '', '', '', '', '', ''];
let currentPlayer = 'X';
let gameActive = true;
const scores = {
  X: 0,
  O: 0,
  draw: 0,
};

const winningConditions = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

const cells = document.querySelectorAll('.cell');
const statusDisplay = document.getElementById('status');
const resetButton = document.getElementById('resetButton');
const scoreXDisplay = document.getElementById('scoreX');
const scoreODisplay = document.getElementById('scoreO');
const scoreDrawDisplay = document.getElementById('scoreDraw');

const init = () => {
  cells.forEach((cell) => {
    cell.addEventListener('click', handleCellClick);
  });
  resetButton.addEventListener('click', resetGame);
  updateScoreDisplay();
};

const handleCellClick = (event) => {
  const clickedCell = event.target;
  const clickedCellIndex = parseInt(clickedCell.getAttribute('data-index'), 10);

  if (board[clickedCellIndex] !== '' || !gameActive) {
    return;
  }

  board[clickedCellIndex] = currentPlayer;
  clickedCell.textContent = currentPlayer;
  clickedCell.classList.add(currentPlayer.toLowerCase());

  checkResult();
};

const checkResult = () => {
  let roundWon = false;
  let winningCombination = null;

  for (let i = 0; i < winningConditions.length; i++) {
    const [a, b, c] = winningConditions[i];
    if (board[a] === '' || board[b] === '' || board[c] === '') {
      continue;
    }
    if (board[a] === board[b] && board[b] === board[c]) {
      roundWon = true;
      winningCombination = [a, b, c];
      break;
    }
  }

  if (roundWon) {
    handleWin(winningCombination);
    return;
  }

  if (!board.includes('')) {
    handleDraw();
    return;
  }

  switchPlayer();
};

const handleWin = (winningCombination) => {
  gameActive = false;
  statusDisplay.textContent = `Player ${currentPlayer} wins!`;

  winningCombination.forEach((index) => {
    cells[index].classList.add('winner');
  });

  scores[currentPlayer]++;
  updateScoreDisplay();
};

const handleDraw = () => {
  gameActive = false;
  statusDisplay.textContent = "It's a draw!";
  scores.draw++;
  updateScoreDisplay();
};

const switchPlayer = () => {
  currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
  statusDisplay.textContent = `Player ${currentPlayer}'s turn`;
};

const resetGame = () => {
  board = ['', '', '', '', '', '', '', '', ''];
  currentPlayer = 'X';
  gameActive = true;
  statusDisplay.textContent = `Player ${currentPlayer}'s turn`;

  cells.forEach((cell) => {
    cell.textContent = '';
    cell.classList.remove('x', 'o', 'winner');
  });
};

const updateScoreDisplay = () => {
  scoreXDisplay.textContent = scores.X;
  scoreODisplay.textContent = scores.O;
  scoreDrawDisplay.textContent = scores.draw;
};

init();
