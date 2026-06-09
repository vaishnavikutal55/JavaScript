let boxes = document.querySelectorAll(".box");
let resetButton = document.querySelector("#reset");
let newGameButton = document.querySelector("#new-btn");
let msgContainer = document.querySelector(".msg-container");
let msg = document.querySelector("#msg");
let winLine = document.querySelector("#win-line"); // AI GENERATED CODE

let turnO =true; //playerx, playery

const winPatterns = [
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,3,6],
    [1,4,7],
    [2,5,8],
    [0,4,8],
    [2,4,6]
];

const resetGame = () => {
    turnO = true;
    enableBoxes();
    msgContainer.classList.add("hide");
   winLine.style.display = "none";
winLine.style.transform = "";
winLine.style.width = "";
winLine.style.top = "";
winLine.style.left = "";


};
boxes.forEach((box) => {
    box.addEventListener("click", () => {
        if (turnO) {
            box.innerText = "O";
            turnO = false;
        } else {
            box.innerText = "X";
            turnO = true;
        }
        box.disabled = true;

        checkWin();
    });
});


    const disableBoxes = () => {
        for(let box of boxes) { 
            box.disabled = true;
        }
    };


    const enableBoxes = () => {
        for(let box of boxes) { 
            box.disabled = false;
            box.innerText = "";
        }
    };


    const showWinner = (winner) => {
        msg.innerText = `Congratulations, Winner is ${winner}`;
        msgContainer.classList.remove("hide");
        disableBoxes();
    };



const checkWin = () => {
    for (let pattern of winPatterns) {
        let pos1Val = boxes[pattern[0]].innerText;
        let pos2Val = boxes[pattern[1]].innerText;
        let pos3Val = boxes[pattern[2]].innerText;

        if(pos1Val !== "" && pos1Val === pos2Val && pos2Val === pos3Val) {
            if(pos1Val === pos2Val && pos2Val === pos3Val) {
                
                drawLine(pattern);
showWinner(pos1Val);

        
        }
    }
    }
    };

    newGameButton.addEventListener("click", resetGame);
    resetButton.addEventListener("click", resetGame);



// AI GENERATED CODE

    const drawLine = (pattern) => {
    winLine.style.display = "block";

    switch(pattern.toString()) {

        case "0,1,2":
            winLine.style.width = "56vmin";
            winLine.style.top = "9vmin";
            winLine.style.left = "2vmin";
            break;

        case "3,4,5":
            winLine.style.width = "56vmin";
            winLine.style.top = "29vmin";
            winLine.style.left = "2vmin";
            break;

        case "6,7,8":
            winLine.style.width = "56vmin";
            winLine.style.top = "49vmin";
            winLine.style.left = "2vmin";
            break;

        case "0,4,8":
            winLine.style.width = "75vmin";
            winLine.style.top = "29vmin";
            winLine.style.left = "-8vmin";
            winLine.style.transform = "rotate(45deg)";
            break;

        case "2,4,6":
            winLine.style.width = "75vmin";
            winLine.style.top = "29vmin";
            winLine.style.left = "-8vmin";
            winLine.style.transform = "rotate(-45deg)";
            break;

            case "0,3,6":
    winLine.style.width = "56vmin";
    winLine.style.top = "29vmin";
    winLine.style.left = "-18vmin";
    winLine.style.transform = "rotate(90deg)";
    break;

case "1,4,7":
    winLine.style.width = "56vmin";
    winLine.style.top = "29vmin";
    winLine.style.left = "2vmin";
    winLine.style.transform = "rotate(90deg)";
    break;

case "2,5,8":
    winLine.style.width = "56vmin";
    winLine.style.top = "29vmin";
    winLine.style.left = "22vmin";
    winLine.style.transform = "rotate(90deg)";
    break;

    }
};
