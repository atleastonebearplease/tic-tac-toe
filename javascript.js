//Start with some ways to make new objects.

function Cell() {
    let token = '';

    function setToken(slotToken) {
        token = slotToken;
    }

    function getToken() {
        return token;
    }

    return {
        setToken, 
        getToken,
    }
}

function GameBoard() {
    _fillGameBoard();


    function slotIsFull(slotNumber) {
        if(_isValidSlot(slotNumber) ){
            return board[slotNumber].getToken() !== ''; 
        }
    }
    
    function setSlotToken(slotNumber, token) {
        //Translate to array numbering. Slots should be in game terms, 1-9, not 0-8
        let arraySlot = slotNumber - 1;

        //check if this is a valid slot number
        if(_isValidSlot(arraySlot) ){

            //check for valid token
            if(token === '' || token === 'X' || token === 'O'){ 
                board[slotNumber].setToken(token);
            } 
            else {
                throw new Error(`Invalid token: ${token}`);
            }
        }
    }

    function getSlotToken(slotNumber){
        if(_isValidSlot(slotNumber) ){
            return board[slotNumber].getToken();
        }
    }

    function clearGameBoard() {
        board = [];
        debugger;
        _fillGameBoard();
    }

    //=============PRIVATE===================

    let board = [];

    function _isValidSlot(slot) {
        if(slot < 0 || slot > 8){
            _invalidSlotError();
        } else {
            return true;
        }
    }

    function _invalidSlotError(){
        throw new Error(`Must be blank, X, or O. Invalid token: ${token}`);
    }

    function _fillGameBoard() {
        for(let i = 0; i<9; i++) {
            board.push(Cell());
        }
    }

    return {
        slotIsFull, 
        setSlotToken,
        getSlotToken,
        clearGameBoard,
    }

}

let board = GameBoard();

board.setSlotToken(1, 'X');
console.log(board.getSlotToken(1));
board.clearGameBoard();
console.log(board.getSlotToken(1));
board.setSlotToken(1, 'O');
console.log(board.getSlotToken(1));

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