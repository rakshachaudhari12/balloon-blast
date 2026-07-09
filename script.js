// ========================================
// Balloon Blast Kids V2.0
// Part 1
// ========================================
// ===========================
// Sound Effects
// ===========================





let level = 1;
let speedMultiplier = 1;

const levelText = document.getElementById("level");

let bgMusic = document.getElementById("bgMusic");



const popSound = new Audio("sounds/pop.mp3");

popSound.volume = 1.0;


function playPopSound() {
    const sound = new Audio("sounds/pop.mp3");
    sound.volume = 1.0;
    sound.play();
}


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

level = 1;
speedMultiplier = 1;

levelText.innerHTML = "🏆 Level 1";

balloonInterval=
setInterval(createBalloon,1000);

timerInterval=
setInterval(updateTimer,1000);

targetInterval=
setInterval(changeTarget,8000);

bgMusic.volume = 0.3; // volume 30%
    bgMusic.play();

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

    // 8% chance of Golden Balloon
let isGolden = Math.random() < 0.08;

  if (isGolden) {
    balloon.src = "images/gold-balloon.svg";
} else {
    balloon.src = "images/" + randomColor + "-balloon.svg";
}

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




if (isGolden) {

    score += 25;

    scoreText.innerHTML = "⭐ " + score;

    updateLevel();

    showFloatingText(
        "+25",
        balloon.style.left,
        bottom,
        "#FFD700"
    );

    createParticles(
        rect.left + rect.width / 2,
        rect.top + rect.height / 2,
        "#FFD700"
    );

    balloon.remove();

    return;
}



        clearInterval(move);

        // Correct Balloon

        if(randomColor===targetColor){

            score+=10;

            scoreText.innerHTML=
            "⭐ "+score;

updateLevel();

balloonSpeed = 3 * speedMultiplier;


            showFloatingText(
                "+10",
                balloon.style.left,
                bottom,
                "#00c853"
            );


const rect = balloon.getBoundingClientRect();

createParticles(

rect.left + rect.width/2,

rect.top + rect.height/2,

randomColor

);

screenShake();


popSound.currentTime = 0;
popSound.play();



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

    plus.style.fontWeight="bold";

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


function createParticles(x,y,color){

    for(let i=0;i<15;i++){

        const particle=document.createElement("div");

        particle.className="particle";

        particle.style.left=x+"px";

        particle.style.top=y+"px";

        particle.style.background=color;

        particle.style.setProperty(
        "--x",
        (Math.random()*160-80)+"px"
        );

        particle.style.setProperty(
        "--y",
        (Math.random()*160-80)+"px"
        );

        gameArea.appendChild(particle);

        setTimeout(function(){

            particle.remove();

        },800);

    }

}

function screenShake(){

    document.body.classList.add("shake");

    setTimeout(function(){

        document.body.classList.remove("shake");

    },250);

}

function updateLevel(){

    if(score >= 500){

        level = 5;
        speedMultiplier = 1.20;

    }else if(score >= 300){

        level = 4;
        speedMultiplier = 1.15;

    }else if(score >= 200){

        level = 3;
        speedMultiplier = 1.10;

    }else if(score >= 100){

        level = 2;
        speedMultiplier = 1.05;

    }else{

        level = 1;
        speedMultiplier = 1;

    }

    levelText.innerHTML = "🏆 Level " + level;

}

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

window.addEventListener("resize", () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
});