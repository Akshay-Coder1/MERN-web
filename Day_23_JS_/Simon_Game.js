let gameSeq = [];
let userSeq = [];

let btns = ['yellow', 'red', 'green', 'blue'];

let started = false;
let level = 0;
let score = [];

let h2 = document.querySelector("h2");
document.addEventListener("keypress", function() {
    if(started == false) {
        started = true;
        console.log("key pressed...");
        levelUp();
    }
});

function btnFlash(btn) {
    btn.classList.add("flash")
    setTimeout(()=> {
        btn.classList.remove("flash");
    }, 500);
}
function levelUp(event) {
    userSeq = [];
    level++;
    h2.innerText = `Level ${level}`;
    let randNo = Math.floor(Math.random()*3);
    let randColor = btns[randNo];
    let randBtn = document.querySelector(`.${randColor}`);
    // console.log(randNo);
    // console.log(randBtn);
    gameSeq.push(randColor);
    console.log(gameSeq);
    btnFlash(randBtn);
}

function checkAns(index) {
    if(userSeq[index] === gameSeq[index]) {
        if(userSeq.length == gameSeq.length) {
            setTimeout(levelUp, 1000);
        }
    } else {
        h2.innerHTML = `Game over, <b>Your Score ${level}</b></br>Press any key to Restart the game...`;

        score.push(level);
        maxScore(score);
        document.querySelector('body').style.backgroundColor = "red";
        setTimeout(function() {
            document.querySelector('body').style.backgroundColor = "white"
        }, 200);

        reset();
    }
}

function btnpressed() {
    console.log("Button was pressed");
    console.log(this);
    let btn = this;
    btnFlash(btn);
    userColor = btn.getAttribute("id");
    userSeq.push(userColor);
    checkAns(userSeq.length-1);
}

let allBtns = document.querySelectorAll(".btn");
for(btn of allBtns) {
    btn.addEventListener("click", btnpressed);
}

function reset() {
    started = false;
    gameSeq = [];
    userSeq = [];
    level = 0;
}

let h3 = document.querySelector('h3');

function maxScore(score) {
    let max = 0;
    for(i of score) {
        max = Math.max(i, max);
    }
    h3.innerHTML = `Top Score - ${max}`;
    console.log(max);
   
}