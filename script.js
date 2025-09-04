const textDisplay = document.getElementById("text-display");
const inputText = document.getElementById("input-text");
const startBtn = document.getElementById("start-btn");
const timerElement = document.getElementById("timer");
const wpmElement = document.getElementById("wpm");
const accuracyElement = document.getElementById("accuracy");

let startTime;
let timer;
let isRunning = false;
let isPaused = false;
let elapsedTime1=0;

const sampleTexts = [
    "Practice makes a man perfect in everything he does.",
    "Typing speed is an essential skill for developers.",
    "JavaScript makes websites more interactive and engaging.",
    "Learning new skills daily improves your productivity.",
    "Code, test, and refine your projects for better results."
];

function startTest() {
    const randomText = sampleTexts[Math.floor(Math.random() * sampleTexts.length)];
    textDisplay.textContent = randomText;
    inputText.value = "";
    inputText.disabled = false;
    inputText.focus();
    elapsedTime1=0;
    timerElement.textContent = "0";
    wpmElement.textContent = "0";
    accuracyElement.textContent = "0";
    startTime = new Date().getTime();
    isRunning = true;
    isPaused = false;
    clearInterval(timer);
    timer = setInterval(updateTimer, 1000);
}

function updateTimer() {
    if (!isRunning || isPaused) return;
    elapsedTime1 += 1;
    timerElement.textContent = elapsedTime1;
}

function calculateResults() {
    if (isPaused) return; // Do not calculate while paused

    const originalText = textDisplay.textContent;
    const typedText = inputText.value.trim();
    const elapsedTime = parseInt(timerElement.textContent);
    const wordsTyped = typedText.split(" ").filter(word => word !== "").length;

    const wpm = elapsedTime > 0 ? Math.round((wordsTyped / elapsedTime) * 60) : 0;

    let correctChars = 0;
    for (let i = 0; i < typedText.length; i++) {
        if (typedText[i] === originalText[i]) correctChars++;
    }
    if(typedText.length>originalText.length+5){
        startTest();
        alert("Error");
    }
    const accuracy = Math.round((correctChars / originalText.length) * 100);
    if(accuracy>95){
        startTest();
        alert(`Congrats you have ${accuracy}% Accuracy`);
    }
    wpmElement.textContent = wpm;
    accuracyElement.textContent = accuracy;
    
}

inputText.addEventListener("input", calculateResults);

startBtn.addEventListener("click", startTest);

inputText.addEventListener("blur", () => {
    isPaused = true;
    clearInterval(timer);
});

inputText.addEventListener("focus", () => {
    if (isRunning) {
        isPaused = false;
        timer = setInterval(updateTimer, 1000);
    }
});

