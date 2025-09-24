function GameBoard() {
    let _board = [];
    
    _fillGameBoard();

    function slotIsFull(slotNumber) {
        let arraySlot = slotNumber - 1;
        
        if(_isInRange(arraySlot) ){
            return _board[arraySlot] !== ''; 
        }
    }
    
    function setSlotToken(slotNumber, token) {
        //Translate to array numbering. Slots should be in game terms, 1-9, not 0-8
        let arraySlot = slotNumber - 1;

        //check if this is a valid slot number
        if(_isInRange(arraySlot) ){

            //check for valid token
            if(token === 'X' || token === 'O'){ 
                _board[arraySlot] = token;
            } 
            else {
                throw new Error(`Invalid token: ${token}`);
            }
        }
    }

    function getSlotToken(slotNumber){
        //Translate to array numbering
        let arraySlot = slotNumber - 1;
        
        if(_isInRange(arraySlot) ){
            return _board[arraySlot];
        }
    }

    function clearGameBoard() {
        _board = [];
        _fillGameBoard();
    }

    //=============PRIVATE===================

    let winningCombos = [
        [1, 2, 3],
        [4, 5, 6],
        [7, 8, 9],

        [1, 5, 9],
        [3, 5, 7],

        [1, 4, 7],
        [2, 5, 8],
        [3, 6, 9]
    ]

    function _isInRange(slot) {
        if(slot < 0 || slot > 8){
            throw new Error(`Must be blank, X, or O. Invalid token: ${slot}`);
        } else {
            return true;
        }
    }

    function _fillGameBoard() {
        for(let i = 0; i<9; i++) {
            _board.push('');
        }
    }

    function isWinningCombo(playerToken) {
        for(let i = 0; i < winningCombos.length; i++) {
            if(getSlotToken(winningCombos[i][0]) === playerToken &&
               getSlotToken(winningCombos[i][1])=== playerToken &&
               getSlotToken(winningCombos[i][2]) === playerToken) {
                return true;
            }
        }

        return false;
    }

    return {
        slotIsFull, 
        setSlotToken,
        getSlotToken,
        clearGameBoard,
        isWinningCombo,
    }

}

function Player(playerName = "Player", playerToken = 'X') {
    let wins = 0;
    let name = playerName;
    let token = playerToken;

    function win() {
        wins += 1;
    }

    function getWins() {
        return wins;
    }

    function getName() {
        return name;
    }

    function getToken() {
        return token;
    }

    return {
        win,
        getWins,
        getName,
        getToken,
    }
}

function View() {
    let domSlots = document.querySelectorAll(".ticTacToeSlot");

    let score1 = document.querySelector('#first-player-score');
    let score2 = document.querySelector('#second-player-score');

    let winnerDisplay = document.querySelector('.winner-display');

    function renderBoard(gameBoard) {
        for(let i = 0; i < domSlots.length; i++) {
            domSlots[i].innerText = gameBoard.getSlotToken(i + 1);
        }

        let divider = "---------";
        let row1 = `${gameBoard.getSlotToken(1)} | ${gameBoard.getSlotToken(2)} | ${gameBoard.getSlotToken(3)} |`;
        let row2 = `${gameBoard.getSlotToken(4)} | ${gameBoard.getSlotToken(5)} | ${gameBoard.getSlotToken(6)} |`;
        let row3 = `${gameBoard.getSlotToken(7)} | ${gameBoard.getSlotToken(8)} | ${gameBoard.getSlotToken(9)} |`;

        console.log(row1);
        console.log(divider);
        console.log(row2);
        console.log(divider);
        console.log(row3);
    }

    function renderWinner(winnerString) {
        if(winnerString === ''){
            winnerString = "No winner yet";
        }

        winnerDisplay.innerText = winnerString;
    }

    function renderScores(player1Score, player2Score) {
        score1.innerHTML = player1Score;
        score2.innerHTML = player2Score;
    }


    return {
        renderBoard,
        renderWinner,
        renderScores,
    }
}

const ticTacToe = (function() {
    let player1 = Player("Player 1", 'X');
    let player2 = Player("Player 2", 'O');
    let winnerString = "";

    let currentPlayer = player1;

    let gameBoard = GameBoard();
    let view = View();

    let domBoard = document.querySelector('.game-board');
    let newMatchButton = document.querySelector(".new-match-button");

    newMatch();

    function handleMove(event) {
        if(event.target.matches(".ticTacToeSlot") ) {

            let slot = event.target.dataset.slot;

            if(!gameBoard.slotIsFull(slot) ){
                gameBoard.setSlotToken(slot, currentPlayer.getToken());

                if(gameBoard.isWinningCombo(currentPlayer.getToken())){
                    currentPlayer.win();
                    winnerString = `${currentPlayer.getName()} has won the match!`;
                    view.renderWinner(winnerString);
                }

                if(currentPlayer === player1){
                    currentPlayer = player2;
                } else {
                    currentPlayer = player1;
                }


                view.renderBoard(gameBoard);
                view.renderScores(player1.getWins(), player2.getWins());
            }
        }
    }

    domBoard.addEventListener('click', handleMove);

    function newMatch() {
        gameBoard.clearGameBoard();
        winnerString = "";
        currentPlayer = player1;
        view.renderBoard(gameBoard);
        view.renderWinner(winnerString);
    }

    newMatchButton.addEventListener('click', newMatch);

    function getCurrentPlayer(){
        return currentPlayer.getName();
    }

    return {
        handleMove,
        newMatch,
        getCurrentPlayer,
    }
})();




/*
Psuedocode for game logic

Initialize the game _board with Cells()
Render the game _board, current player and token, and both player socres
Upon click
    If the move is valid
        fill the slot
        if the move makes for a winning combination
            call player.win() (increase score)
            display the current player as the winner (again, alert for now, can change later)
        change to the next player
        update the _board (or just render the _board entirely)
        show the next player to the players
    If the move is not valid (the spot is full)
        display an alert (may change later)

Reset button on Click
    clear the game _board model
    render the game _board
    Don't touch the scores

Possibly implement a log on the side using PubSub for fun
*/