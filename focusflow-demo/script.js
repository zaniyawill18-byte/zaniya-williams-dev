// I collect the task elements here so I can update every progress number together.
const taskCheckboxes = document.querySelectorAll(".task-check");
const tasksDone = document.getElementById("tasksDone");
const tasksCompleted = document.getElementById("tasksCompleted");
const tasksRemaining = document.getElementById("tasksRemaining");
const progressPercent = document.getElementById("progressPercent");
const progressTitle = document.getElementById("progressTitle");
const progressFill = document.getElementById("progressFill");


function updateTaskProgress() {
    const totalTasks = taskCheckboxes.length;
    let completedTasks = 0;

    taskCheckboxes.forEach(function (checkbox) {
        const task = checkbox.closest(".task-item");

        if (checkbox.checked) {
            completedTasks += 1;
            task.classList.add("done");
        } else {
            task.classList.remove("done");
        }
    });

    const remainingTasks = totalTasks - completedTasks;
    const percentComplete = Math.round((completedTasks / totalTasks) * 100);

    tasksDone.textContent = completedTasks + "/" + totalTasks;
    tasksCompleted.textContent = completedTasks;
    tasksRemaining.textContent = remainingTasks;
    progressPercent.textContent = percentComplete + "%";
    progressTitle.textContent = "You're " + percentComplete + "% complete.";
    progressFill.style.width = percentComplete + "%";
}


taskCheckboxes.forEach(function (checkbox) {
    checkbox.addEventListener("change", updateTaskProgress);
});


// These buttons give the user a suggestion based on the energy they select.
const energyButtons = document.querySelectorAll(".energy-button");
const energyText = document.getElementById("energyText");
const energyMessage = document.getElementById("energyMessage");

energyButtons.forEach(function (button) {
    button.addEventListener("click", function () {
        energyButtons.forEach(function (otherButton) {
            otherButton.classList.remove("selected");
        });

        button.classList.add("selected");
        const energy = button.dataset.energy;
        energyText.textContent = energy;

        if (energy === "Low") {
            energyMessage.textContent = "Low energy: choose one small task and work for 10 minutes.";
        } else if (energy === "High") {
            energyMessage.textContent = "High energy: start with the hardest task on your list.";
        } else {
            energyMessage.textContent = "Good energy: choose one priority and complete a full focus block.";
        }
    });
});


// The timer uses seconds because that makes the countdown math easier for me to follow.
const timerDisplay = document.getElementById("timerDisplay");
const timerMode = document.getElementById("timerMode");
const timerCircle = document.getElementById("timerCircle");
const startTimerButton = document.getElementById("startTimerButton");
const resetTimerButton = document.getElementById("resetTimerButton");

const startingSeconds = 25 * 60;
let secondsLeft = startingSeconds;
let timerInterval = null;


function updateTimerDisplay() {
    const minutes = Math.floor(secondsLeft / 60);
    const seconds = secondsLeft % 60;
    const minuteText = String(minutes).padStart(2, "0");
    const secondText = String(seconds).padStart(2, "0");

    timerDisplay.textContent = minuteText + ":" + secondText;
}


function startOrPauseTimer() {
    if (timerInterval !== null) {
        clearInterval(timerInterval);
        timerInterval = null;
        timerMode.textContent = "Paused";
        startTimerButton.textContent = "Continue";
        timerCircle.classList.remove("active");
        return;
    }

    timerMode.textContent = "In Progress";
    startTimerButton.textContent = "Pause";
    timerCircle.classList.add("active");

    timerInterval = setInterval(function () {
        secondsLeft -= 1;
        updateTimerDisplay();

        if (secondsLeft === 0) {
            clearInterval(timerInterval);
            timerInterval = null;
            timerMode.textContent = "Complete";
            startTimerButton.textContent = "Start Again";
            timerCircle.classList.remove("active");
            secondsLeft = startingSeconds;
        }
    }, 1000);
}


function resetTimer() {
    clearInterval(timerInterval);
    timerInterval = null;
    secondsLeft = startingSeconds;
    timerMode.textContent = "Ready";
    startTimerButton.textContent = "Start";
    timerCircle.classList.remove("active");
    updateTimerDisplay();
}


startTimerButton.addEventListener("click", startOrPauseTimer);
resetTimerButton.addEventListener("click", resetTimer);

updateTaskProgress();
updateTimerDisplay();
