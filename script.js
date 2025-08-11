const timerDisplay = document.getElementById('timer-display');
const startBtn = document.getElementById('start-btn');
const stopBtn = document.getElementById('stop-btn');
const resetBtn = document.getElementById('reset-btn');

let timer;
let minutes = 25;
let seconds = 0;
let isWorkTime = true;
let isPaused = true;

function updateDisplay() {
    timerDisplay.textContent = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
}

function startTimer() {
    if (isPaused) {
        isPaused = false;
        timer = setInterval(() => {
            if (seconds === 0) {
                if (minutes === 0) {
                    // Switch between work and break
                    isWorkTime = !isWorkTime;
                    minutes = isWorkTime ? 25 : 5;
                    alert(isWorkTime ? "作業時間です！" : "休憩時間です！");
                } else {
                    minutes--;
                    seconds = 59;
                }
            } else {
                seconds--;
            }
            updateDisplay();
        }, 1000);
    }
}

function stopTimer() {
    isPaused = true;
    clearInterval(timer);
}

function resetTimer() {
    stopTimer();
    isWorkTime = true;
    minutes = 25;
    seconds = 0;
    updateDisplay();
}

startBtn.addEventListener('click', startTimer);
stopBtn.addEventListener('click', stopTimer);
resetBtn.addEventListener('click', resetTimer);

// Initial display
updateDisplay();
