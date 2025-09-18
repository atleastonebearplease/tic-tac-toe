//Start with some ways to make new objects.
function GameBoard() {
    let board = [];
    
    _fillGameBoard();

    function slotIsFull(slotNumber) {
        if(_isValidSlot(slotNumber) ){
            return board[slotNumber] !== ''; 
        }
    }
    
    function setSlotToken(slotNumber, token) {
        //Translate to array numbering. Slots should be in game terms, 1-9, not 0-8
        let arraySlot = slotNumber - 1;

        //check if this is a valid slot number
        if(_isValidSlot(arraySlot) ){

            //check for valid token
            if(token === 'X' || token === 'O'){ 
                board[slotNumber] = token;
            } 
            else {
                throw new Error(`Invalid token: ${token}`);
            }
        }
    }

    function getSlotToken(slotNumber){
        if(_isValidSlot(slotNumber) ){
            return board[slotNumber];
        }
    }

    function clearGameBoard() {
        board = [];
        _fillGameBoard();
    }

    //=============PRIVATE===================

    let winningCombos = [
        [1, 2, 3],
        [4, 5, 6],
        [7, 8, 9],
        [1, 5, 6],
        [3, 5, 7],
        [1, 4, 7],
        [2, 5, 8],
        [3, 6, 9]
    ]

    function _isValidSlot(slot) {
        if(slot < 0 || slot > 8){
            throw new Error(`Must be blank, X, or O. Invalid token: ${token}`);
        } else {
            return true;
        }
    }

    function _fillGameBoard() {
        for(let i = 0; i<9; i++) {
            board.push('');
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

function TicTacToe() {

}

let board = GameBoard();

board.setSlotToken(1, 'X');
console.log(board.getSlotToken(1));
board.clearGameBoard();
console.log(board.getSlotToken(1));
board.setSlotToken(1, 'O');
console.log(board.getSlotToken(1));

board.setSlotToken(1, 'O');
board.setSlotToken(4, 'O');
board.setSlotToken(7, 'O');

console.log(board.isWinningCombo('O'));

/*
Psuedocode for game logic

Initialize the game board with Cells()
Render the game board, current player and token, and both player socres
Upon click
    If the move is valid
        fill the slot
        if the move makes for a winning combination
            call player.win() (increase score)
            display the current player as the winner (again, alert for now, can change later)
        change to the next player
        update the board (or just render the board entirely)
        show the next player to the players
    If the move is not valid (the spot is full)
        display an alert (may change later)

Reset button on Click
    clear the game board model
    render the game board
    Don't touch the scores

Possibly implement a log on the side using PubSub for fun
*/