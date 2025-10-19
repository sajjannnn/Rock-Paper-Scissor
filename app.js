let playerAns = null;
let computerAns= null;
let score = 0;
//to be selected by player
const option  = document.querySelector("span.options")  
option.addEventListener("click",function(e){
    let playerChosen = document.getElementById("player")
     if(e.target.id === "scissor"){
        playerChosen.src = 'images/Scissor.png';
        playerAns = "scissor"
     }else if(e.target.id === "paper"){
         playerChosen.src = 'images/Paper.png'
         playerAns = "paper"
     }else{
        playerChosen.src = 'images/Stone.png'
        playerAns = "stone"
     }
     computerTurn();
});

// random image by pc
function computerTurn(){

var num = Math.floor(Math.random()*3);
console.log(num);

 const  data = [
    {
        img :'images/Scissor.png',
        id : "scissor"
    },
    {
        img :'images/Paper.png',
        id : "paper"
    },
    {
        img : 'images/Stone.png',
        id : "stone"
    }

]
const computerSide = document.getElementById("computer-plays");
computerSide.src = data[num].img;
computerAns = data[num].id


//win losss draw 

let  decisions = document.getElementById("decision");
if(playerAns === "scissor" && computerAns ==="paper" ||
   playerAns === "stone" && computerAns === "scissor" ||
   playerAns === "paper" && computerAns === "stone"){
    //win✂️ ￼📃
    decisions.textContent = "Win";
    score++;
   }else if(
    playerAns === "scissor" && computerAns ==="scissor" ||
    playerAns === "paper" && computerAns ==="paper" ||
    playerAns === "stone" && computerAns ==="stone" ){
        //draw
    decisions.textContent = "Draw"

    }else{
        //loss
    decisions.textContent = "Loss";
    score--;

    }
        document.getElementById("score-card").textContent = `Score : ${score}`;
}
//reset button

const reset = document.getElementById("reset-score");
        reset.addEventListener("click", function(e){
            score = 0;
        document.getElementById("score-card").textContent = `Score : ${score}`;

})


