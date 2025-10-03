// // Get references to the light elements
// const redLight = document.getElementById('redLight');
// const yellowLight = document.getElementById('yellowLight');
// const greenLight = document.getElementById('greenLight');

// // Timing constants in milliseconds
// const GREEN_DURATION = 5000;
// const YELLOW_DURATION = 2000;
// const RED_DURATION = 6000;

// // Function to turn off all lights (reset classes)
// function turnOffAll() {
//     redLight.className = 'light red-off';
//     yellowLight.className = 'light yellow-off';
//     greenLight.className = 'light green-off';
// }

// // State functions
// function goGreen() {
//     turnOffAll();
//     greenLight.className = 'light green-on';
//     // After GREEN_DURATION, switch to yellow
//     setTimeout(goYellow, GREEN_DURATION);
// }

// function goYellow() {
//     turnOffAll();
//     yellowLight.className = 'light yellow-on';
//     // After YELLOW_DURATION, switch to red
//     setTimeout(goRed, YELLOW_DURATION);
// }

// function goRed() {
//     turnOffAll();
//     redLight.className = 'light red-on';
//     // After RED_DURATION, loop back to green
//     setTimeout(goGreen, RED_DURATION);
// }

// // Start the simulation loop
// goRed(); 
// // You can start with any light, but RED is typical for a full cycle to begin.




// Get references to DOM elements
const redLight = document.getElementById('redLight');
const yellowLight = document.getElementById('yellowLight');
const greenLight = document.getElementById('greenLight');

const overrideRedBtn = document.getElementById('overrideRed');
const overrideYellowBtn = document.getElementById('overrideYellow');
const overrideGreenBtn = document.getElementById('overrideGreen');
const statusMessage = document.getElementById('statusMessage');

// --- Configuration ---
// Timing constants in milliseconds
const GREEN_DURATION = 5000;
const YELLOW_DURATION = 2000;
const RED_DURATION = 6000;
const OVERRIDE_DURATION = 8000; // Manual override lasts for 8 seconds

// --- State Variables ---
let currentLight = 'red'; // Initial state of the light
let trafficLightInterval; // Stores the interval ID for the automatic sequence
let overrideTimeout;    // Stores the timeout ID for the manual override reset
let isOverrideActive = false; // Flag to indicate if manual override is active

// --- Helper Functions ---

function turnOffAll() {
    redLight.classList.remove('red-on');
    yellowLight.classList.remove('yellow-on');
    greenLight.classList.remove('green-on');
    redLight.classList.add('red-off');
    yellowLight.classList.add('yellow-off');
    greenLight.classList.add('green-off');
}

function setLight(color) {
    turnOffAll(); // First, turn off all lights
    
    // Then, turn on the specified light
    switch (color) {
        case 'red':
            redLight.classList.remove('red-off');
            redLight.classList.add('red-on');
            break;
        case 'yellow':
            yellowLight.classList.remove('yellow-off');
            yellowLight.classList.add('yellow-on');
            break;
        case 'green':
            greenLight.classList.remove('green-off');
            greenLight.classList.add('green-on');
            break;
    }
    currentLight = color; // Update the current state
}

function updateStatus(message, isOverride = false) {
    statusMessage.textContent = message;
    if (isOverride) {
        statusMessage.classList.remove('normal');
    } else {
        statusMessage.classList.add('normal');
    }
}

function disableOverrideButtons(disable) {
    overrideRedBtn.disabled = disable;
    overrideYellowBtn.disabled = disable;
    overrideGreenBtn.disabled = disable;
}

// --- Automatic Traffic Light Sequence ---

function startTrafficLightSequence() {
    // Clear any existing interval to prevent multiple sequences running
    clearInterval(trafficLightInterval);
    updateStatus("Automatic sequence running.", false);
    disableOverrideButtons(false); // Enable buttons when auto sequence is active

    trafficLightInterval = setInterval(() => {
        if (isOverrideActive) {
            // If override is active, do nothing and wait for it to clear
            return;
        }

        switch (currentLight) {
            case 'red':
                setLight('green');
                break;
            case 'green':
                setLight('yellow');
                break;
            case 'yellow':
                setLight('red');
                break;
        }
    }, getDurationForCurrentLight()); // Use a dynamic duration

    // Initial call to set the light immediately
    setLight(currentLight); 
}

// This helper function gets the duration for the *current* light state
// This allows the `setInterval` to wait the correct amount of time before changing.
function getDurationForCurrentLight() {
    switch (currentLight) {
        case 'red': return RED_DURATION;
        case 'green': return GREEN_DURATION;
        case 'yellow': return YELLOW_DURATION;
        default: return RED_DURATION; // Fallback
    }
}

// --- Manual Override Logic ---

function applyManualOverride(color) {
    // 1. Clear existing timers/intervals
    clearInterval(trafficLightInterval); // Stop automatic sequence
    clearTimeout(overrideTimeout);      // Clear any pending override reset

    isOverrideActive = true;
    disableOverrideButtons(true); // Disable buttons while override is active

    setLight(color);
    updateStatus(`MANUAL OVERRIDE: Forced ${color.toUpperCase()} for ${OVERRIDE_DURATION / 1000} seconds!`, true);

    // 2. Set a timeout to revert to automatic mode
    overrideTimeout = setTimeout(() => {
        isOverrideActive = false;
        startTrafficLightSequence(); // Resume the automatic sequence
        updateStatus("Override expired. Resuming automatic sequence.", false);
        disableOverrideButtons(false); // Re-enable buttons
    }, OVERRIDE_DURATION);
}

// --- Event Listeners for Override Buttons ---

overrideRedBtn.addEventListener('click', () => applyManualOverride('red'));
overrideYellowBtn.addEventListener('click', () => applyManualOverride('yellow'));
overrideGreenBtn.addEventListener('click', () => applyManualOverride('green'));

// --- Initialization ---

// Start the automatic sequence when the page loads
startTrafficLightSequence();