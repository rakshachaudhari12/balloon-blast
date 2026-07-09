// ========================================
// Balloon Blast Kids V2.0
// Part 1
// ========================================

// ---------- Home ----------
const home = document.getElementById("home");
const game = document.getElementById("game");
const gameOver = document.getElementById("gameOver");

const playBtn = document.getElementById("playBtn");
const howBtn = document.getElementById("howBtn");
const restartBtn = document.getElementById("restartBtn");
const homeBtn = document.getElementById("homeBtn");

// ---------- Game ----------
const gameArea = document.getElementById("gameArea");

const scoreText = document.getElementById("score");
const timerText = document.getElementById("timer");
const targetText = document.getElementById("target");
const lifeText = document.getElementById("life");

// ---------- Game Over ----------
const finalScore = document.getElementById("finalScore");
const finalTime = document.getElementById("finalTime");

const gameBestScore = document.getElementById("gameBestScore");
const gameBestTime = document.getElementById("gameBestTime");

const bestScoreHome = document.getElementById("bestScore");
const bestTimeHome = document.getElementById("bestTime");

// ---------- Variables ----------

let score = 0;

let lives = 5;

let seconds = 0;

let gameRunning = false;

let balloonSpeed = 3;

let balloonInterval;
let timerInterval;
let targetInterval;

const colors = [
    "red",
    "blue",
    "green",
    "yellow"
];

let targetColor = "";

let lastTarget = "";

// ========================================
// Local Storage
// ========================================

let bestScore =
Number(localStorage.getItem("bestScore")) || 0;

let bestTime =
Number(localStorage.getItem("bestTime")) || 0;

bestScoreHome.innerHTML = bestScore;

bestTimeHome.innerHTML = formatTime(bestTime);

// ========================================
// Buttons
// ========================================

playBtn.onclick = function () {

    startGame();

}

restartBtn.onclick = function () {

    location.reload();

}

homeBtn.onclick = function () {

    location.reload();

}

howBtn.onclick = function () {

alert(

"🎈 Pop only Target Balloon\n\n" +

"⭐ Correct = +10\n\n" +

"❤️ Wrong = Lose Life\n\n" +

"🏆 Survive as long as possible!"

);

}

// ========================================
// Start Game
// ========================================

function startGame(){

home.style.display="none";

game.style.display="block";

gameRunning=true;

updateLives();

changeTarget();

scoreText.innerHTML="⭐ 0";

timerText.innerHTML="⏱ 00:00";

balloonInterval=
setInterval(createBalloon,1000);

timerInterval=
setInterval(updateTimer,1000);

targetInterval=
setInterval(changeTarget,8000);

}

// ========================================
// Timer
// ========================================

function updateTimer(){

seconds++;

timerText.innerHTML=
"⏱ "+formatTime(seconds);

// Very Slow Speed Increase

if(seconds%30==0){

balloonSpeed+=0.2;

}

}

// ========================================
// Time Format
// ========================================

function formatTime(sec){

let min=Math.floor(sec/60);

let second=sec%60;

if(min<10){

min="0"+min;

}

if(second<10){

second="0"+second;

}

return min+":"+second;

}

// ========================================
// Target
// ========================================

function changeTarget(){

let random;

do{

random=
colors[Math.floor(Math.random()*colors.length)];

}while(random===lastTarget);

lastTarget=random;

targetColor=random;

targetText.innerHTML=
"🎯 POP "+targetColor.toUpperCase();

targetText.style.color=targetColor;

}

// ========================================
// Lives
// ========================================

function updateLives(){

let heart="";

for(let i=0;i<lives;i++){

heart+="❤️";

}

lifeText.innerHTML=heart;

if(lives<=0){

endGame();

}

}


// ========================================
// Balloon Creation
// ========================================

function createBalloon(){

    if(!gameRunning){
        return;
    }

    const balloon=document.createElement("img");

    const randomColor=
    colors[Math.floor(Math.random()*colors.length)];

    balloon.src=
    "images/"+randomColor+"-balloon.svg";

    balloon.className="balloon";

    balloon.dataset.color=randomColor;

    balloon.style.left=
    Math.random()*85+"%";

    gameArea.appendChild(balloon);

    let bottom=-120;

    const move=setInterval(function(){

        if(!gameRunning){

            clearInterval(move);

            balloon.remove();

            return;

        }

        bottom+=balloonSpeed;

        balloon.style.bottom=
        bottom+"px";

        if(bottom>window.innerHeight){

            clearInterval(move);

            balloon.remove();

        }

    },20);

    // ===============================
    // Balloon Click
    // ===============================

    balloon.onclick=function(){

        clearInterval(move);

        // Correct Balloon

        if(randomColor===targetColor){

            score+=10;

            scoreText.innerHTML=
            "⭐ "+score;

            showFloatingText(
                "+10",
                balloon.style.left,
                bottom,
                "#00c853"
            );

        }

        // Wrong Balloon

        else{

            lives--;

            updateLives();

            showFloatingText(
                "-❤️",
                balloon.style.left,
                bottom,
                "#ff1744"
            );

        }

        // Pop Animation

        balloon.classList.add("pop");

        // Mobile Vibration

        if(navigator.vibrate){

            navigator.vibrate(30);

        }

        setTimeout(function(){

            balloon.remove();

        },250);

    };

}

// ========================================
// Floating Text
// ========================================

function showFloatingText(text,left,bottom,color){

    const plus=document.createElement("div");

    plus.className="scorePlus";

    plus.innerHTML=text;

    plus.style.left=left;

    plus.style.bottom=bottom+"px";

    plus.style.color=color;

    gameArea.appendChild(plus);

    setTimeout(function(){

        plus.remove();

    },900);

}

// ========================================
// END GAME
// ========================================

function endGame(){

    gameRunning = false;

    clearInterval(balloonInterval);
    clearInterval(timerInterval);
    clearInterval(targetInterval);

    // Remove Remaining Balloons

    document.querySelectorAll(".balloon").forEach(function(balloon){

        balloon.remove();

    });

    // Final Score

    finalScore.innerHTML = score;

    finalTime.innerHTML = formatTime(seconds);

    // Best Score

    if(score > bestScore){

        bestScore = score;

        localStorage.setItem("bestScore",bestScore);

    }

    // Best Time

    if(seconds > bestTime){

        bestTime = seconds;

        localStorage.setItem("bestTime",bestTime);

    }

    // Update Home Screen

    bestScoreHome.innerHTML = bestScore;

    bestTimeHome.innerHTML = formatTime(bestTime);

    // Update Game Over

    gameBestScore.innerHTML = bestScore;

    gameBestTime.innerHTML = formatTime(bestTime);

    // Hide Game

    game.style.display = "none";

    // Show Popup

    gameOver.style.display = "flex";

}

// ========================================
// OPTIONAL
// Prevent Right Click
// ========================================

document.addEventListener("contextmenu",function(e){

    e.preventDefault();

});

// ========================================
// OPTIONAL
// Prevent Image Drag
// ========================================

document.addEventListener("dragstart",function(e){

    e.preventDefault();

});

// ========================================
// Future Features
// ========================================

// 🔊 Pop Sound
// ☁ Moving Clouds
// 🌈 Day/Night Theme
// 🎁 Rewards
// 🪙 Coins
// 📺 AdMob
// 🎵 Background Music

console.log("🎈 Balloon Blast Kids V2.0 Loaded Successfully");