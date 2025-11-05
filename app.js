let game=[];
let user=[];
let btns=["box1","box2","box3","box4"];

let started = false;
let level = 0;
let highScore = 0;

let h2 = document.querySelector(".h2");
let allBox = document.querySelectorAll(".box");
let hh = document.querySelector("h2");

document.addEventListener("keypress",function(){
    if (started == false){
        console.log("game is started");
        started = true;

        levelUp();
    }
});

function btnFlash(box){
    box.classList.add("flash");
    setTimeout(function(){
        box.classList.remove("flash");
    },300);
};
function btnFlashUser(box){
    box.classList.add("userFlash");
    setTimeout(function(){
        box.classList.remove("userFlash");
    },300);
};
function levelUp(){
    user = [];
    level++;
    h2.innerText=`level ${level}`;
    let rndint=Math.floor(Math.random()*4);
    let rndclr=btns[rndint];
    let rndbtn=document.querySelector(`.${rndclr}`);
    game.push(rndclr);
    btnFlash(rndbtn);
}
function getAns(index){
    // let index = level-1;

    if(user[index] === game[index]){
        if(user.length==game.length){
            setTimeout(levelUp, 1000);
        };
    }else{
        h2.innerHTML = `Game Over! your score was <b>${level}<b><br>Press Any key to Start.`;
        document.querySelector("body").style.backgroundColor="red";
        setTimeout(function(){
            document.querySelector("body").style.backgroundColor="white";
        }, 150);
        if (level > highScore) {
            highScore = level;
        }
        hh.innerHTML = `Your HighScore is = ${highScore}`;
        reset();
    };

};
function btnpress(){
    let btn = this;
    btnFlashUser(btn);
    userclr = btn.getAttribute("id");
    user.push(userclr);

    getAns(user.length-1);
};
for(box of allBox){
    box.addEventListener("click",btnpress);
};
function reset(){
    started = false;
    game = [];
    user = [];
    level = 0;
};