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
    }
}

window.customElements.define("grid-board", Board);
const board = new Board();
document.getElementById("grid-box").appendChild(board);