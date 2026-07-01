let boxes=document.querySelectorAll(".box")
let reset_bt=document.querySelector("#reset-btn")
let msg=document.querySelector("#msg")
let newGameBtn = document.querySelector("#new-btn");
let msgContainer = document.querySelector(".msg-container");

let turnO=true;

let count=0

const winTurns=[
    [0,1,2],
    [0,3,6],

    [0,4,8],
    [1,4,7],
    [2,5,8],
    [2,4,6],
    [3,4,5],
    [6,7,8],
]
const gameDraw=()=>{
    msg.innerText= `Game is a Draw`
    msgContainer.classList.remove("hide");
    disableBoxes();
}

const show_winner=(winner)=>{
    msg.innerText=`winner is ${winner}`
    msgContainer.classList.remove("hide")
    disableBoxes()

}
const disableBoxes=()=>{
    for(let box of boxes){
        box.disabled=true
    }
}
const enableBoxes=()=>{
    turnO=true;
    for(let box of boxes){
        box.disabled=false
        box.innerText=""

    }
}
const resetGame = () => {
    count=0;
  turnO = true;
 enableBoxes();
  msgContainer.classList.add("hide");
}


 const check_winner= ()=>{
    for(let pattern of winTurns){
        let pos1=boxes[pattern[0]].innerText
        let pos2=boxes[pattern[1]].innerText
        let pos3=boxes[pattern[2]].innerText

        if(pos1!="" && pos2!="" && pos3!=""){
            if(pos1===pos2 && pos2===pos3){
                show_winner(pos1)
                return true
                
            }
        }
    }
    return false;
 }
boxes.forEach((box)=>{
    box.addEventListener("click",()=>{
        console.log("button is clicked")
        if(turnO){
            box.innerText="O";
            turnO=false;
            count++;
        }
        else{
            box.innerText="X";
            turnO=true;
            count++;
        }
        box.disabled=true;

        let iswinner=check_winner();
        
        if(count==9 && !iswinner){
            gameDraw()
        }
    //     else{
    //         check_winner()
    //     }
     })
})

reset_bt.addEventListener("click",resetGame)
newGameBtn.addEventListener("click",resetGame)
