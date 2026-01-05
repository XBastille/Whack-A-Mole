let scoreDisplay = document.getElementById('score');
let timerDisplay = document.getElementById('timer');
let holes = document.querySelectorAll('.hole');
let startBtn = document.getElementById('startBtn');
let score = 0;
let timeLeft = 30;
let moleInterval;
let timerInterval;
let gameRunning = false;

function removeMole() {
    holes.forEach(hole => hole.classList.remove('mole'));
}

function showRandomMole() {
    removeMole();
    let randomIndex = Math.floor(Math.random() * 9);
    holes[randomIndex].classList.add('mole');
}

holes.forEach(hole => {
    hole.addEventListener('click', function() {
        if (this.classList.contains('mole') && gameRunning) {
            score++;
            scoreDisplay.innerHTML = score;
            this.classList.remove('mole');
        }
    });
});

function updateTimer() {
    timeLeft--;
    timerDisplay.innerHTML = timeLeft;
    
    if (timeLeft <= 0) {
        endGame();
    }
}

function endGame() {
    gameRunning = false;
    clearInterval(moleInterval);
    clearInterval(timerInterval);
    removeMole();
    alert('Game Over! Your score: ' + score);
    startBtn.disabled = false;
}

startBtn.addEventListener('click', function() {
    score = 0;
    timeLeft = 30;
    scoreDisplay.innerHTML = score;
    timerDisplay.innerHTML = timeLeft;
    gameRunning = true;
    startBtn.disabled = true;
    moleInterval = setInterval(showRandomMole, 800);
    timerInterval = setInterval(updateTimer, 1000);
});
