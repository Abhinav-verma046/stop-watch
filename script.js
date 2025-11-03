let milliseconds = 0;
let seconds = 0;
let minutes = 0;
let interval = null;
let isRunning = false;

const timeDisplay = document.getElementById("time");
const startBtn = document.getElementById("start");
const stopBtn = document.getElementById("stop");
const resetBtn = document.getElementById("reset");

// Format time as MM:SS:MS
function formatTime() {
  const m = String(minutes).padStart(2, "0");
  const s = String(seconds).padStart(2, "0");
  const ms = String(Math.floor(milliseconds / 10)).padStart(2, "0"); // 2 digits
  return `${m}:${s}:${ms}`;
}

// Update display every 10 milliseconds
function startTimer() {
  if (!isRunning) {
    isRunning = true;
    interval = setInterval(() => {
      milliseconds += 10;
      if (milliseconds >= 1000) {
        milliseconds = 0;
        seconds++;
      }
      if (seconds >= 60) {
        seconds = 0;
        minutes++;
      }
      timeDisplay.textContent = formatTime();
    }, 10);
  }
}

function stopTimer() {
  clearInterval(interval);
  isRunning = false;
}

function resetTimer() {
  clearInterval(interval);
  isRunning = false;
  milliseconds = 0;
  seconds = 0;
  minutes = 0;
  timeDisplay.textContent = "00:00:00";
}

// Event listeners
startBtn.addEventListener("click", startTimer);
stopBtn.addEventListener("click", stopTimer);
resetBtn.addEventListener("click", resetTimer);
