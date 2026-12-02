const buttons = document.querySelectorAll("button");

function getComputerChoice() {
    let choice = Math.floor(Math.random() * 3);
    if (choice === 0) {
        return "Rock";
    }
    if (choice === 1) {
        return "Paper";
    }
    else {
        return "Scissor";
    }
}

function getHumanChoice(event) {
    const classes = event.currentTarget.classList;

    if (classes.contains("rock")) return "Rock";
    if (classes.contains("paper")) return "Paper";
    if (classes.contains("scissor")) return "Scissor";
}

let computerScore = 0;
let humanScore = 0;

    function playRound(humanChoice, computerChoice) {
        const para = document.createElement("p");
        if ((humanChoice === "Rock" && computerChoice === "Scissor") || (humanChoice === "Paper" && computerChoice === "Rock") || (humanChoice === "Scissor" && computerChoice === "Paper")) {
            para.textContent = "You win! " + humanChoice + " beats " + computerChoice;
            humanScore++;
            document.body.appendChild(para);
        }
        else if (humanChoice === computerChoice) {
            para.textContent = "Draw!";
            document.body.appendChild(para);
        }
        else {
            para.textContent = "You lose! " + computerChoice + " beats " + humanChoice;
            document.body.appendChild(para);
            computerScore++;
        }
        updateScore();
    }

    const score = document.createElement("div");
    document.body.appendChild(score);

    function updateScore() {
    score.textContent = "You: " + humanScore + " | Computer: " + computerScore;
}


buttons.forEach((button) => {
    button.addEventListener("click", (event) => {
        playRound(getHumanChoice(event), getComputerChoice());
    });
});

updateScore();