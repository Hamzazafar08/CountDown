// COUNTDOWN TIMER - COMPLETE FUNCTIONALITY
// DOM elements
const timerDisplay = document.getElementById('timerDisplay');
const completionDiv = document.getElementById('completionMessage');
const minutesInput = document.getElementById('minutesInput');
const startBtn = document.getElementById('startBtn');
const resetBtn = document.getElementById('resetBtn');

// Timer state variables
let totalSeconds = 300;        // default 5 minutes = 300 seconds
let timerInterval = null;
let isRunning = false;

/**
 * Convert total seconds to MM:SS format
 * @param {number} seconds - total seconds (>=0)
 * @returns {string} formatted time mm:ss
 */
function formatTime(seconds) {
  if (seconds < 0) seconds = 0;
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
}

/**
 * Update the timer display and show completion message if needed
 */
function updateDisplay() {
  timerDisplay.textContent = formatTime(totalSeconds);
  
  // Show completion message when timer hits zero
  if (totalSeconds <= 0) {
    completionDiv.textContent = "🎉 TIME'S UP! 🎉";
    completionDiv.style.color = "#ffd966";
    // If timer is still running (edge case), stop it
    if (isRunning) {
      stopCountdown();
    }
  } else {
    // Clear completion message when time is positive
    if (completionDiv.textContent !== "") {
      completionDiv.textContent = "";
    }
  }
}

/**
 * Stop the countdown timer (clear interval, update flags)
 */
function stopCountdown() {
  if (timerInterval) {
    clearInterval(timerInterval);
    timerInterval = null;
  }
  isRunning = false;
  startBtn.disabled = false;   // re-enable start button
  // Reset button always stays enabled
}

/**
 * Start the countdown timer (decrement every second)
 */
function startCountdown() {
  // Prevent multiple intervals
  if (isRunning) return;
  
  // Edge case: if totalSeconds is already 0, show message and do nothing
  if (totalSeconds <= 0) {
    completionDiv.textContent = "🎉 TIME'S UP! 🎉";
    return;
  }
  
  isRunning = true;
  startBtn.disabled = true;   // disable start while running
  
  timerInterval = setInterval(() => {
    if (totalSeconds > 0) {
      totalSeconds--;
      updateDisplay();
    }
    
    // If timer reaches zero, stop countdown and show final message
    if (totalSeconds <= 0) {
      stopCountdown();
      updateDisplay();        // ensures message appears and display shows 00:00
      completionDiv.textContent = "🎉 TIME'S UP! 🎉";
      completionDiv.style.color = "#ffd966";
    }
  }, 1000);
}

/**
 * Reset the timer: stop current countdown, load value from input field
 */
function resetTimer() {
  // Stop any ongoing countdown
  if (isRunning) {
    stopCountdown();
  }
  
  // Read minutes from input (allow testing different durations)
  let mins = parseInt(minutesInput.value, 10);
  
  // Validate input: if NaN, negative, or empty, default to 0
  if (isNaN(mins) || mins < 0) {
    mins = 0;
  }
  // Optional upper bound to keep sane (max 9999 minutes)
  if (mins > 9999) mins = 9999;
  
  // Set total seconds based on minutes
  totalSeconds = mins * 60;
  
  // Update the display
  updateDisplay();
  
  // Clear any leftover completion message if time is > 0
  if (totalSeconds > 0) {
    completionDiv.textContent = "";
  } else {
    // If reset to 0 minutes, show hint instead of completion
    completionDiv.textContent = "⏰ set a duration and press start";
    completionDiv.style.color = "#b0defa";
  }
  
  // Ensure start button is enabled (stopCountdown already does that, but double-check)
  startBtn.disabled = false;
}

/**
 * Synchronize timer with input field when user changes minutes,
 * but only if timer is NOT running (prevents interference)
 */
function syncWithInput() {
  if (!isRunning) {
    let mins = parseInt(minutesInput.value, 10);
    if (isNaN(mins) || mins < 0) mins = 0;
    if (mins > 9999) mins = 9999;
    totalSeconds = mins * 60;
    updateDisplay();
    
    if (totalSeconds === 0) {
      completionDiv.textContent = "⏰ enter minutes > 0 to start";
      completionDiv.style.color = "#b0defa";
    } else {
      // Only clear message if it's not a completion message
      if (completionDiv.textContent !== "🎉 TIME'S UP! 🎉") {
        completionDiv.textContent = "";
      }
    }
  }
}

// ---------- EVENT LISTENERS ----------
// Start button: begins countdown
startBtn.addEventListener('click', () => {
  if (totalSeconds <= 0) {
    completionDiv.textContent = "⏰ please set a positive duration (minutes)";
    completionDiv.style.color = "#ffb347";
    return;
  }
  startCountdown();
});

// Reset button: stops timer and loads duration from input
resetBtn.addEventListener('click', resetTimer);

// Input field: live preview when timer is not active
minutesInput.addEventListener('input', syncWithInput);

// Optional: prevent negative seconds or weird decimals
minutesInput.addEventListener('change', () => {
  let val = parseInt(minutesInput.value, 10);
  if (isNaN(val)) val = 0;
  if (val < 0) val = 0;
  minutesInput.value = val;
  if (!isRunning) syncWithInput();
});

// Initialize timer on page load
function init() {
  minutesInput.value = 5;     // default 5 minutes
  totalSeconds = 300;
  updateDisplay();
  completionDiv.textContent = "";
  startBtn.disabled = false;
  isRunning = false;
  if (timerInterval) clearInterval(timerInterval);
}

init();