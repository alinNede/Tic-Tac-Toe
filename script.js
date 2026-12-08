class Cell extends HTMLElement {
    // 0 - empty, 1 - X, 2 - O
    #state;
    #id
    
    constructor(id) {
        super();
        this.#id = id;
    }
    
    connectedCallback() {
        this.classList.add("grid-cell");
        this.textContent = "";
        this.#state = 0;
        this.addEventListener('click', () => {
            this.#handleMouseClick();
        });
        this.addEventListener('mouseover', () => {
            this.#handleMouseOver();
        });
        this.addEventListener('mouseout', () => {
            this.#handleMouseOut();
        });
    }
    
    #handleMouseOut () {
        this.classList.remove("highlighted");
    }
    
    #handleMouseOver () {
        this.classList.add("highlighted");
    }  
    
    #handleMouseClick () {
        // https://stackoverflow.com/questions/23344625/create-javascript-custom-event
        // https://javascript.info/dispatch-events
        this.dispatchEvent(new CustomEvent("cell-click", {
            detail: this,
            bubbles: true
        }));
    }
    
    #setState(symbol)  {
        if (symbol === "X") {
            this.#state = 1;
        } else {
            this.#state = 2;
        }
    }
    
    reset() {
        this.textContent = "";
        this.#state = 0;
    }
    
    draw(symbol) {
        this.textContent = symbol;
        this.#setState(symbol);
    }
    
    getState() {
        return this.#state;
    }
    
    getId() {
        return this.#id;
    }
}

class Board extends HTMLElement {
    #winLines = [
        [0, 1, 2], [3, 4, 5], [6, 7, 8], 
        [0, 3, 6], [1, 4, 7], [2, 5, 8],
        [0, 4, 8], [2, 4, 6]
    ];
    #boardData = ["", "", "", "", "", "", "", "", ""];
    #cells = [];
    
    constructor() {
        super();
    }
    
    connectedCallback() {
        this.classList.add("grid-board");
        this.#buildCells();
    }
    
    #buildCells() {
        for (let i = 0; i < 9; ++i) {
            const cell = new Cell(i);
            this.#cells.push(cell);
            this.appendChild(cell);
        }
    }
    
    handleTurn(cell, symbol) {
        if (cell.getState() !== 0) {
            return false;
        }
        cell.draw(symbol);
        this.#boardData[cell.getId()] = symbol;
        return true;
    }
    
    getGameResult() {
        for (let [a, b, c] of this.#winLines) {
            if (this.#boardData[a] === this.#boardData[b] && this.#boardData[a] === this.#boardData[c]) {
                // return winner (X || O)
                return this.#boardData[a];
            }
        }
        return "T";
    }

    isFull() {
        return !this.#boardData.includes("");
    }
    
    reset() {
        this.#boardData.fill("");
        this.#cells.forEach(element => {
            element.reset();
        });
    }
}

class Player extends HTMLElement {
    #scoreSpan;
    #score;
    #imgPath;
    #label;
    #symbol
    
    constructor(imgPath, label, symbol) {
        super();
        this.#score = 0;
        this.#imgPath = imgPath;
        this.#label = label;
        this.#symbol = symbol;
    } 
    
    connectedCallback() {
        // create visual feed of the player name and image
        const nameSpan = document.createElement("span");
        nameSpan.classList.add("label-style")
        nameSpan.textContent = this.#label;
        const imgSpan = document.createElement("span");
        const img = document.createElement("img");
        img.src = this.#imgPath;
        img.alt = this.#label;
        img.classList.add("player-img");
        imgSpan.appendChild(img);
        //create visual for score
        this.#scoreSpan = document.createElement("span");
        this.#scoreSpan.classList.add("score-style");
        this.#scoreSpan.textContent = this.#score;
        // create span element for player name and image
        const playerSpan = document.createElement("span");
        playerSpan.append(nameSpan, imgSpan);
        // append to this element all info of player object
        this.append(playerSpan, this.#scoreSpan);
    }
    
    addWin() {
        ++this.#score;
    }
    
    updateScore() {
        this.#scoreSpan.textContent = this.#score;
    }
    
    getSymbol() {
        return this.#symbol;
    }
}

class Game {
    #board;
    #player1;
    #player2;
    #currentPlayer;
    #tieScore = 0;
    #scoreboard;
    #round;
    
    constructor() {
        this.#board = new Board();
        this.#board.addEventListener("cell-click", (e) => {
            this.#clickEvent(e.detail);
        });
        this.#player1 = new Player("resources/player1.svg", "PLAYER 1", "X");
        this.#player2 = new Player("resources/player2.svg", "PLAYER 2", "O");
        this.#scoreboard = document.getElementById("info-box");
        document.getElementById("grid-box").appendChild(this.#board);
        this.#scoreboard.prepend(this.#player1);
        this.#scoreboard.append(this.#player2);
        this.#currentPlayer = this.#player1;
        this.#round = 1;
    }
    
    #clickEvent(cell) {
        const succesTurn = this.#board.handleTurn(cell, this.#currentPlayer.getSymbol());
        if (succesTurn) {
            this.#changePlayer();
            this.#checkGameState();
        }
    }
    
    #changePlayer() {
        if (this.#currentPlayer === this.#player1) {
            this.#currentPlayer = this.#player2;
        } else {
            this.#currentPlayer = this.#player1;
        }
    }
    
    #checkGameState() {
        if (this.#board.isFull()) {
            setTimeout(() => {
                this.#nextRound();
            }, 1500);
        }
    }
    
    #nextRound() {
        this.#updateScore();
        this.#resetBoard();
    }
    
    #updateScore() {
        switch (this.#board.getGameResult()) {
            case "X":
            this.#player1.addWin();
            this.#player1.updateScore();
            break;
            case "O":
            this.#player2.addWin();
            this.#player2.updateScore();
            break;
            default:
            ++this.#tieScore;
            document.getElementById("tie-score").textContent = this.#tieScore;
        }
    }
    
    #resetBoard() {
        this.#board.reset();
        ++this.#round;
        this.#setNextRoundPlayer();
    }
    
    #setNextRoundPlayer() {
        if (this.#round % 2 === 0) {
            this.#currentPlayer = this.#player2;
        } else {
            this.#currentPlayer = this.#player1;
        }
    }
}

window.customElements.define("cell-element", Cell);
window.customElements.define("grid-board-element", Board);
window.customElements.define("player-element", Player);
new Game();