
let userScore = 0;
let compScore = 0;
let totalRounds = 0;

const choices = document.querySelectorAll(".Choice");

const msg = document.querySelector("#msg");
const userScorePara = document.querySelector("#User-score");
const compScorePara = document.querySelector("#Comp-score");
const roundPara = document.querySelector("#round");
const result = document.querySelector("#result");
const restart = document.querySelector("#restart");

// Generate Computer Choice

const genCompChoice = () => {
    const options = ["Rock", "Paper", "Scissors"];
    const randIdx = Math.floor(Math.random() * 3);
    return options[randIdx];
};

// Draw Game

const drawGame = () => {
    msg.innerText = "Game Draw!";
    msg.style.backgroundColor = "#081b31";
};

// Show Winner

const showWinner = (userWin, userChoice, compChoice) => {

    if (userWin) {
        userScore++;
        userScorePara.innerText = userScore;

        msg.innerText = `You Win! Your ${userChoice} beats ${compChoice}`;
        msg.style.backgroundColor = "green";

    } else {
        compScore++;
        compScorePara.innerText = compScore;

        msg.innerText = `You Lose! ${compChoice} beats Your ${userChoice}`;
        msg.style.backgroundColor = "red";
    }
};

// Final Winner

const checkFinalWinner = () => {

    if (userScore > compScore) {
        result.innerText = "🏆 You are the Winner!";
        result.style.color = "green";

    } else if (compScore > userScore) {
        result.innerText = "💻 Computer is the Winner!";
        result.style.color = "red";

    } else {
        result.innerText = "🤝 Match Draw!";
        result.style.color = "orange";
    }

    msg.innerText = "20 Rounds Completed!";

    choices.forEach((choice) => {
        choice.style.pointerEvents = "none";
    });

    restart.style.display = "inline-block";
};

// Play Game

const playGame = (userChoice) => {

    if (totalRounds >= 20) return;

    const compChoice = genCompChoice();

    totalRounds++;
    roundPara.innerText = totalRounds;

    if (userChoice === compChoice) {
        drawGame();

    } else {
        let userWin = true;

        if (userChoice === "Rock") {
            userWin = compChoice === "Scissors";

        } else if (userChoice === "Paper") {
            userWin = compChoice === "Rock";

        } else {
            userWin = compChoice === "Paper";
        }

        showWinner(userWin, userChoice, compChoice);
    }

    if (totalRounds === 20) {
        checkFinalWinner();
    }
};

// Click Events

choices.forEach((choice) => {

    choice.addEventListener("click", () => {
        const userChoice = choice.getAttribute("id");
        playGame(userChoice);
    });

});

// Restart Game

restart.addEventListener("click", () => {

    userScore = 0;
    compScore = 0;
    totalRounds = 0;

    userScorePara.innerText = 0;
    compScorePara.innerText = 0;
    roundPara.innerText = 0;

    msg.innerText = "Play your move!";
    msg.style.backgroundColor = "#081b31";

    result.innerText = "";
    restart.style.display = "none";

    choices.forEach((choice) => {
        choice.style.pointerEvents = "auto";
    });

});
