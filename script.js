let score = 0;

const choices = ["Rock", "Paper", "Scissors"];

function playGame(userChoice) {
    const computerChoice =
        choices[Math.floor(Math.random() * 3)];

    document.getElementById("userChoice").textContent =
        userChoice;

    document.getElementById("computerChoice").textContent =
        computerChoice;

    let result = "";

    if (userChoice === computerChoice) {
        result = "It's a Draw!";
    } 
    else if (
        (userChoice === "Rock" && computerChoice === "Scissors") ||
        (userChoice === "Paper" && computerChoice === "Rock") ||
        (userChoice === "Scissors" && computerChoice === "Paper")
    ) {
        result = "You Win! 🎉";
        score++;
    } 
    else {
        result = "Computer Wins! 😢";
    }

    document.getElementById("result").textContent = result;
    const resultEl = document.getElementById("result");
    const scoreEl = document.getElementById("score");

    // remove any previous result classes
    resultEl.classList.remove("win", "lose", "draw");

    if (result.includes("Win")) {
        resultEl.classList.add("win");
    } else if (result.includes("Draw")) {
        resultEl.classList.add("draw");
    } else {
        resultEl.classList.add("lose");
    }

    scoreEl.textContent = score;
    // small pulse on score when changed
    scoreEl.classList.remove("pulse");
    void scoreEl.offsetWidth;
    scoreEl.classList.add("pulse");
}

document.getElementById("rock")
.addEventListener("click", function () {
    playGame("Rock");
});

document.getElementById("paper")
.addEventListener("click", function () {
    playGame("Paper");
});

document.getElementById("scissors")
.addEventListener("click", function () {
    playGame("Scissors");
});