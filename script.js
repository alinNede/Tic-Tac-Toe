class Board extends HTMLElement {
    #cells = [];
    #boardData = ["", "", "", "", "", "", "", "", ""];

   constructor() {
        super();
    }

    connectedCallback() {
        this.classList.add("grid-board");
        this.#buildCells();
    }

    #buildCells() {
        for (let i = 0; i < 9; ++i) {
            const cell = document.createElement("div");
            cell.classList.add("grid-cell");
            cell.textContent = this.#boardData[i];
            cell.addEventListener('mouseover', () => {
                this.#handleMouseOver(i);
            });
            cell.addEventListener('mouseout', () => {
                this.#handleMouseOut(i);
            });
            cell.addEventListener('click', () => {
                this.#handleMouseClick(i);
            });
            this.#cells.push(cell);
            this.appendChild(cell);
        }
    }

    #handleMouseOut (cellIndex) {
        this.#cells[cellIndex].classList.remove("highlighted");
    }

    #handleMouseOver (cellIndex) {
        this.#cells[cellIndex].classList.add("highlighted");
        // console.log(cellIndex);
    }  

    #handleMouseClick (cellIndex) {
        // https://stackoverflow.com/questions/23344625/create-javascript-custom-event
        this.dispatchEvent(new CustomEvent("cell-click", {detail: cellIndex}));
    }

    drawSymbol(cellIndex, symbol) {
        this.#boardData[cellIndex] = symbol;
        this.#cells[cellIndex].textContent = symbol; 
        // console.log("draw");   
    }

    getCellContent(cellIndex) {
        return this.#cells[cellIndex].textContent;
    }

    isFull() {
        return !this.#boardData.includes("");
    }

    getGameResult() {
        // To Do
        return "T";
    }
}

class Player extends HTMLElement {
    #scoreSpan;
    #score;
    #imgPath;
    #label;

    constructor(imgPath, label) {
        super();
        this.#score = 0;
        this.#imgPath = imgPath;
        this.#label = label;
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
        // this.#scoreSpan.textContent = "";
        this.#scoreSpan.textContent = this.#score;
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
            this.#handleTurn(e.detail);
        })
        this.#player1 = new Player("resources/player1.svg", "PLAYER 1");;
        this.#player2 = new Player("resources/player2.svg", "PLAYER 2");
        this.#scoreboard = document.getElementById("info-box");
        document.getElementById("grid-box").appendChild(this.#board);
        this.#scoreboard.prepend(this.#player1);
        this.#scoreboard.append(this.#player2);
        this.#currentPlayer = this.#player1;
        this.#round = 1;
    }

    #handleTurn(cellIndex) {
        // console.log(cellIndex);
        if (this.#board.getCellContent(cellIndex) != "") {
            return;
        }
        if (this.#currentPlayer === this.#player1) {
            this.#board.drawSymbol(cellIndex ,"X");
            this.#currentPlayer = this.#player2;
        } else {
            this.#board.drawSymbol(cellIndex, "O");
            this.#currentPlayer = this.#player1;
        }
        ++this.#round;
        this.#checkGameState();
    }
    
    #checkGameState() {
        if (this.#board.isFull()) {
            this.#concludeGame();
        }
    }
    
    #concludeGame() {
        this.#updateScore();
        // this.#resetGame();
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
}

window.customElements.define("grid-board", Board);
window.customElements.define("player-element", Player);

new Game();