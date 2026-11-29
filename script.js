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
            cell.addEventListener('mouseover', () => {
                this.#handleMouseOver(i);
            });
            cell.addEventListener('click', () => {
                this.#handleMouseClick(i);
            });
            this.#cells.push(cell);
            this.appendChild(cell);
        }
    }

    #handleMouseOver (cellIndex) {
    }  

    #handleMouseClick (cellIndex) {
        gameLoop();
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
}

window.customElements.define("grid-board", Board);
window.customElements.define("player-element", Player);
const board = new Board();
const player1 = new Player("resources/player1.svg", "PLAYER 1");
const player2 = new Player("resources/player2.svg", "PLAYER 2");
const scoreboard = document.getElementById("info-box");

document.getElementById("grid-box").appendChild(board);
scoreboard.prepend(player1);
scoreboard.append(player2);
let round = 1;

function gameLoop() {
    console.log("working" + round);
    ++round;
}