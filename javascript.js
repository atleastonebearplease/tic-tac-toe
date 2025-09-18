function GameBoard() {
    let _board = [];
    
    _fillGameBoard();

    function slotIsFull(slotNumber) {
        if(_isValidSlot(slotNumber) ){
            return _board[slotNumber] !== ''; 
        }
    }
    
    function setSlotToken(slotNumber, token) {
        //Translate to array numbering. Slots should be in game terms, 1-9, not 0-8
        let arraySlot = slotNumber - 1;

        //check if this is a valid slot number
        if(_isValidSlot(arraySlot) ){

            //check for valid token
            if(token === 'X' || token === 'O'){ 
                _board[slotNumber] = token;
            } 
            else {
                throw new Error(`Invalid token: ${token}`);
            }
        }
    }

    function getSlotToken(slotNumber){
        if(_isValidSlot(slotNumber) ){
            return _board[slotNumber];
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

function Player(playerName = "Player") {
    let wins = 0;
    let name = playerName;

    function win() {
        wins += 1;
    }

    function getWins() {
        return wins;
    }

    function getName() {
        return name;
    }

    return {
        win,
        getWins,
        getName,
    }
}

function TicTacToe() {

}

let _board = GameBoard();

_board.setSlotToken(1, 'X');
console.log(_board.getSlotToken(1));
_board.clearGameBoard();
console.log(_board.getSlotToken(1));
_board.setSlotToken(1, 'O');
console.log(_board.getSlotToken(1));

_board.setSlotToken(1, 'O');
_board.setSlotToken(4, 'O');
_board.setSlotToken(7, 'O');

console.log(_board.isWinningCombo('O'));


let player1 = Player("Bob");
player1.win();
player1.win();

console.log(player1.getName() + " has won " + player1.getWins() + " time(s)");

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