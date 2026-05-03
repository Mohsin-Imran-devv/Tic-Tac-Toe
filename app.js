let boxes = document.querySelectorAll(".box");
let resetBtn = document.querySelector("#Reset-btn");
let newGamebtn = document.querySelector("#New-btn");
let msgContainer = document.querySelector(".msg-container");
let msg = document.querySelector("#msg");
let turnO = true;

const resetGame = ()=>{
    turnO = true;
    EnableBoxes();
    msgContainer.classList.add("hide");
}
const winPattern = [
  [0,1,2],
  [0,4,8],
  [0,3,6],
  [1,4,7],
  [2,5,8],
  [2,4,6],
  [3,4,5],
  [6,7,8] ]

  
const disableBoxes = () =>{
    for(let box of boxes){
        box.disabled = true;
    }
}
const EnableBoxes = () =>{
    for(let box of boxes){
        box.disabled = false;
        box.innerText = "";
    }
}
  boxes.forEach((box)=>{
     box.addEventListener("click",()=>{
     if(turnO){
        box.innerText = "O";
        turnO = false;
     }
     else{
        box.innerText = "X";
        turnO = true;
     }
     box.disabled = true;
     checkWinner();
     
     })
  })

  const checkWinner = ()=>{
     for( let pattern of winPattern){
        let pos1val =  boxes[pattern[0]].innerText ;
        let pos2val =  boxes[pattern[1]].innerText ;
        let pos3val =  boxes[pattern[2]].innerText ;
        
        if((pos1val != "") && (pos2val != "") && (pos3val != "")){
           if(pos1val === pos2val && pos2val === pos3val){
            showWinner(pos1val);
           }
        }
     }
  }
  const showWinner = (winner) => {
    msg.innerText = `Congratulation winner is ${winner}`
    msgContainer.classList.remove("hide");
    disableBoxes();
    }
   newGamebtn.addEventListener("click",resetGame);
   resetBtn.addEventListener("click",resetGame);