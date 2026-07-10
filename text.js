let boxes = document.querySelectorAll(".box");
let resetBtn = document.querySelector("#resetbtn");
let newgbtn = document.querySelector("#newgbtn");
let msgcontainer =document.querySelector(".msgcontainer");
let msg = document.querySelector("#msg");
let drawmsgcontainer =document.querySelector(".drawmsgcontainer");
let drawmsg = document.querySelector("#drawmsg");

let turnO = true; //playerO

const winpatterns = [
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,3,6],
    [1,4,7],
    [2,5,8],
    [0,4,8],
    [2,4,6],
];
let count = 0;
boxes.forEach((box) => {
    box.addEventListener("click" , () => {
        console.log("box was clicked");
        count++;
        console.log(count);
    if(turnO){
        box.innerText = "O";
         box.style.color = "#6B0F1A";
        turnO = false;
    } else {
        box.innerText = "X";
        box.style.color = "#444B6E";
        turnO = true;
    }
    box.disabled = true;

    checkWinner();
    });
});

   

const resetgame = () => {
turnO=true;
enableboxes();
msgcontainer.classList.add("hide");
}

const enableboxes = () =>{
    for(let box of boxes){
        box.disabled = false;
        box.innerText = "";
    }
};

const disableboxes = () =>{
    for(let box of boxes){
        box.disabled = true;
    }
};

const showWinner = (winner) => {
msg.innerText = `Congratulations ! Winner is ${winner}`;
msgcontainer.classList.remove("hide");
}

// const showDraw = () => {
// drawmsg.innerText = "Its a Draw ! Play Again" 
// drawmsgcontainer.classList.remove("hide");

const checkWinner = () => {
    for ( let pattern of winpatterns) {
      
        let pos1val = boxes[pattern[0]].innerText;
          let pos2val = boxes[pattern[1]].innerText;
            let pos3val = boxes[pattern[2]].innerText;

            if (pos1val != "" && pos2val != "" && pos3val != ""){
                if(pos1val === pos2val && pos2val === pos3val){
                    console.log("winner" , pos1val);
                    disableboxes();
                    showWinner(pos1val);
                }
            }

    }

};

newgbtn.addEventListener("click",resetgame);
resetBtn.addEventListener("click",resetgame);


