// const boxes = document.querySelectorAll(".btn");
// var player = true;

// const winner = [
//     [0,1,2],
//     [3,4,5],
//     [6,7,8],
//     [0,3,6],
//     [1,4,7],
//     [2,5,8],
//     [0,4,8],
//     [2,4,6]
// ];

// function disablebtn(){
//     for(var b of boxes){
//         b.innerHTML = "";
//         b.disable = false;
//     }
// }; 
// function displayWinner(){
//     for(let a of winner){
//         var btn1 =boxes[a[0]].innerHTML;
//         var btn2 = boxes[a[1]].innerHTML;
//          var btn3 = boxes[a[2]].innerHTML;
//          if(btn1!="" && btn2!="" && btn3!=""){
//             if(btn1 === btn2 && btn2 === btn3){
//                 if(btn1==="O"){   
//                     console.log("The winner is Player0");
//                 }
//                 else{
//                     console.log("The winner is Player1");
//                 }
//                 disablebtn();
//             }
//          }
//     }
// };
// boxes.forEach((box)=>{
//     box.addEventListener("click",()=>{
//         if(player){
//             box.textContent ="O";
//             player =false;
//         }
//         else{
//             box.textContent = "X";
//             player = true;
//         }
//         box.disabled = true;
//         displayWinner();
//     });
// });



const boxes = document.querySelectorAll(".btn");

let player = true;
let gameStarted = false;

let player1Name = "";
let player2Name = "";

const turnText = document.getElementById("turn");
const winnerText = document.getElementById("winner");

const winPatterns = [
    [0,1,2],[3,4,5],[6,7,8],
    [0,3,6],[1,4,7],[2,5,8],
    [0,4,8],[2,4,6]
];

// disable initially
boxes.forEach(box => box.disabled = true);

// start game
document.getElementById("startBtn").addEventListener("click", () => {
    player1Name = document.getElementById("player1").value || "Player 1";
    player2Name = document.getElementById("player2").value || "Player 2";

    gameStarted = true;
    player = true;

    turnText.textContent = `${player1Name}'s Turn (X)`;
    winnerText.textContent = "";

    boxes.forEach(box => {
        box.textContent = "";
        box.disabled = false;
        box.classList.remove("x", "o");
    });
});

// click
boxes.forEach((box)=>{
    box.addEventListener("click",()=>{

        if(!gameStarted) return;
        if(box.textContent !== "") return;

        if(player){
            box.textContent = "X";
            box.classList.add("x");
            turnText.textContent = `${player2Name}'s Turn (O)`;
            player = false;
        }
        else{
            box.textContent = "O";
            box.classList.add("o");
            turnText.textContent = `${player1Name}'s Turn (X)`;
            player = true;
        }

        box.disabled = true;
        checkWinner();
    });
});

// check winner
function checkWinner(){
    let isWinner = false;

    for(let pattern of winPatterns){
        let [a,b,c] = pattern;

        let v1 = boxes[a].textContent;
        let v2 = boxes[b].textContent;
        let v3 = boxes[c].textContent;

        if(v1 && v1 === v2 && v2 === v3){
            let winnerName = v1 === "X" ? player1Name : player2Name;

            winnerText.textContent = `🎉 Winner: ${winnerName}`;
            turnText.textContent = "";

            boxes.forEach(box => box.disabled = true);
            gameStarted = false;
            isWinner = true;
        }
    }

    // draw
    if(!isWinner){
        let allFilled = [...boxes].every(box => box.textContent !== "");
        if(allFilled){
            winnerText.textContent = "😐 It's a Draw!";
            turnText.textContent = "";
            gameStarted = false;
        }
    }
}