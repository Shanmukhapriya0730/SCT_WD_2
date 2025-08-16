let startTime;
let updatedTime;
let difference;
let timerInterval;
let isRunning = false;
let laps = [];
let lapCounter = 1;

const display = document.getElementById('display');
const startBtn = document.getElementById('start');
const pauseBtn = document.getElementById('pause');
const resetBtn = document.getElementById('reset');
const lapBtn = document.getElementById('lap');
const lapList = document.getElementById('laps');

function formatTime(ms) {
  let date = new Date(ms);
  let minutes = String(date.getUTCMinutes()).padStart(2, '0');
  let seconds = String(date.getUTCSeconds()).padStart(2, '0');
  let milliseconds = String(date.getUTCMilliseconds()).padStart(3, '0');
  return `${minutes}:${seconds}.${milliseconds}`;
}

function startTimer() {
  if (!isRunning) {
    isRunning = true;
    startTime = new Date().getTime() - (difference || 0);
    timerInterval = setInterval(() => {
      updatedTime = new Date().getTime();
      difference = updatedTime - startTime;
      display.innerText = formatTime(difference);
    }, 10);
  }
}

function pauseTimer() {
  isRunning = false;
  clearInterval(timerInterval);
}

function resetTimer() {
  isRunning = false;
  clearInterval(timerInterval);
  display.innerText = "00:00:00.000";
  difference = 0;
  lapList.innerHTML = '';
  lapCounter = 1;
}

function recordLap() {
  if (isRunning) {
    const li = document.createElement('li');
    li.innerText = `Lap ${lapCounter++}: ${formatTime(difference)}`;
    lapList.appendChild(li);
  }
}

// Attach Events
startBtn.addEventListener('click', startTimer);
pauseBtn.addEventListener('click', pauseTimer);
resetBtn.addEventListener('click', resetTimer);
lapBtn.addEventListener('click', recordLap);
