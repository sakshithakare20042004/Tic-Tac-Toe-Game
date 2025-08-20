let boxes = document.querySelectorAll(".box");
let resetBtn = document.querySelector("#rest-btn");
let newGameButton = document.querySelector("#new-btn");
let msgContainer = document.querySelector(".msg-container");
let msg = document.querySelector("#msg");
let moveCount = 0;
let turnO =true;

const winPattern = [
    [0, 1, 2],
    [0, 3, 6],
    [0, 4, 8],
    [1, 4, 7],
    [2, 5, 8],
    [2, 4, 6],
    [3, 4, 5],
    [6, 7, 8],
];

const resetGame = () =>{
    turnO = true;
    moveCount=0;
    enableBoxes();
    msgContainer.classList.add("hide");
}

boxes.forEach((box) => {

    box.addEventListener("click" , () =>{
       if(turnO){
        box.innerText = "O";
        box.style.color="red";
        turnO = false;
       }else{
        box.innerText="X";
        box.style.color="blue";
        turnO = true;
       }

       box.disabled = true;

       moveCount++;

        if (!checkWinner() && moveCount === 9) {
            showDraw();
        }
    });
    
});

const disableBoxes = () =>{
    for(let box of boxes){
        box.disabled = true;
    }
}

const enableBoxes = () =>{
    for(let box of boxes){
        box.disabled = false;
        box.innerText="";
    }
}

const showWinner = (winner) =>{

    msg.innerText=`Congratulation !! Winner is ${winner}`; 
    msgContainer.classList.remove("hide");
    disableBoxes();
}

const showDraw = () => {
    msg.innerText =`It's a Draw !!`;
    msgContainer.classList.remove("hide");
    disableBoxes();
}

const checkWinner = () =>{
    for(let pattern of winPattern){
        
        let pos1Val = boxes[pattern[0]].innerText;
        let pos2Val = boxes[pattern[1]].innerText;
        let pos3Val = boxes[pattern[2]].innerText;

        if(pos1Val != "" && pos2Val != ""  && pos3Val != ""){

            if(pos1Val === pos2Val && pos2Val === pos3Val){
                showWinner(pos1Val);
            }
        }
    }
};

newGameButton.addEventListener("click" ,resetGame);
resetBtn.addEventListener("click",resetGame);

