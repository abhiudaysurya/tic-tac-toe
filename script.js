const cells = document.querySelectorAll(".cell");
const game = Game();

const updateDisplay = () => {
    const board = game.getBoard();
    cells.forEach((cell, index) => {
        cell.textContent = board[index] || '';
        cell.classList.toggle('taken', board[index] !== null);
    });
};

const showMessage = (message) => {
    const messageEl = document.getElementById('message');
    if (messageEl) {
        messageEl.textContent = message;
    }
};

cells.forEach((element, index) => {
    element.addEventListener('click', (e) => {
        const result = game.makeMove(index);
        
        if (result.success) {
            updateDisplay();
            
            if (result.gameOver) {
                if (result.winner) {
                    const winnerName = result.winner === 'X' ? 'abhiuday' : 'computer';
                    showMessage(`${winnerName} wins!`);
                } else if (result.draw) {
                    showMessage("It's a draw!");
                }
            } else {
                updateCurrentPlayerMessage();
            }
        }
    });
});

const updateCurrentPlayerMessage = () => {
    if (game.isGameActive()) {
        const currentPlayer = game.getCurrentPlayer();
        const playerName = currentPlayer.name;
        const marker = currentPlayer.marker;
        showMessage(`${playerName}'s turn (${marker})`);
    }
};

// Reset button functionality
const resetBtn = document.getElementById('resetBtn');
resetBtn.addEventListener('click', () => {
    game.resetGame();
    updateDisplay();
    updateCurrentPlayerMessage();
});

// Initialize the display
updateDisplay();
updateCurrentPlayerMessage();

function Gameboard() {
    const board = new Array(9).fill(null);

    const putMarker = (player, position) => {
        if (!board[position]) {
            board[position] = player.marker;
            return true;
        }
        return false;
    };

    const getBoard = () => {
        return [...board];
    };

    const resetBoard = () => {
        board.fill(null);
    };

    return { putMarker, getBoard, resetBoard };
}

function Player(name, marker) {
    return { name, marker };
}

function Game() {
    const gameboard = Gameboard();
    const PlayerX = Player("abhiuday", "X");
    const PlayerO = Player("computer", "O");
    let currentPlayer = PlayerX;
    let gameActive = true;
    
    const winningCombinations = [
        [0, 1, 2], [3, 4, 5], [6, 7, 8], // rows
        [0, 3, 6], [1, 4, 7], [2, 5, 8], // columns
        [0, 4, 8], [2, 4, 6] // diagonals
    ];
    
    const switchPlayer = () => {
        currentPlayer = currentPlayer === PlayerX ? PlayerO : PlayerX;
    };
    
    const checkWinner = () => {
        const board = gameboard.getBoard();
        
        for (let combination of winningCombinations) {
            const [a, b, c] = combination;
            if (board[a] && board[a] === board[b] && board[a] === board[c]) {
                return board[a];
            }
        }
        return null;
    };
    
    const checkDraw = () => {
        const board = gameboard.getBoard();
        return board.every(cell => cell !== null);
    };
    
    const makeMove = (position) => {
        if (!gameActive) return false;
        
        if (gameboard.putMarker(currentPlayer, position)) {
            const winner = checkWinner();
            
            if (winner) {
                gameActive = false;
                return { success: true, winner: winner, gameOver: true };
            } else if (checkDraw()) {
                gameActive = false;
                return { success: true, draw: true, gameOver: true };
            } else {
                switchPlayer();
                return { success: true, gameOver: false };
            }
        }
        return { success: false };
    };
    
    const resetGame = () => {
        gameboard.resetBoard();
        currentPlayer = PlayerX;
        gameActive = true;
    };
    
    const getCurrentPlayer = () => currentPlayer;
    const isGameActive = () => gameActive;
    const getBoard = () => gameboard.getBoard();
    
    return { makeMove, resetGame, getCurrentPlayer, isGameActive, getBoard };
}