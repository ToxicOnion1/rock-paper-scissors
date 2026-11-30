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

function getHumanChoice() {
    let choice = prompt("Choose between rock, paper, and scissors");
    let pick = choice.charAt(0).toUpperCase() + choice.slice(1).toLowerCase();
    return pick;
}

function playGame() {
    let computerScore = 0;
    let humanScore = 0;

    function playRound(humanChoice, computerChoice) {
        if ((humanChoice === "Rock" && computerChoice === "Scissor") || (humanChoice === "Paper" && computerChoice === "Rock") || (humanChoice === "Scissor" && computerChoice === "Paper")) {
            console.log("You win! " + humanChoice + " beats " + computerChoice);
            humanScore++;
        }
        else if (humanChoice === computerChoice) {
            console.log("Draw!");
        }
        else {
            console.log("You lose! " + computerChoice + " beats " + humanChoice);
            computerScore++;
        }
    }

    for(let i = 0; i < 5; i++) {
        const humanSelection = getHumanChoice();
        const computerSelection = getComputerChoice();

        playRound(humanSelection, computerSelection);
    }

    console.log("Computer: " + computerScore);
    console.log("You: " + humanScore);
}

playGame();