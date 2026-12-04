function getHumanChoice() {
    let humanChoice = prompt("To play, you need to choose: rock, paper or scissors?");
    return humanChoice;
}

function getComputerChoice() {
    let randomNumber = Math.floor(Math.random() * 3);
    if(randomNumber === 0) {
        return "rock";
    } else if(randomNumber === 1) {
        return "paper";
    } else {
        return "scissors";
    }
}

function playRound(humanChoice, computerChoice) {

    humanChoice = humanChoice.toLowerCase();
    if(humanChoice === computerChoice) {
        return "It's a tie!";
    } else if((humanChoice === "rock" && computerChoice === "scissors")) {
        return "human!";
    } else if(humanChoice === "paper" && computerChoice === "rock") {
        return "human!";
    } else if(humanChoice === "scissors" && computerChoice === "paper") {
        return "human!";
    } else if(humanChoice === "rock" && computerChoice === "paper") {
        return "Computer!";
    } else if(humanChoice === "paper" && computerChoice === "scissors") {
        return "Computer!";
    } else if(humanChoice === "scissors" && computerChoice === "rock") {
        return "Computer!";
    }
}

function playGame() {
    let humanScore = 0;
    let computerScore = 0;
    for(let i = 0; i < 5; i++) {
        let humanChoice = getHumanChoice();
        let computerChoice = getComputerChoice();
        let result = playRound(humanChoice, computerChoice);
        if(result === "human!") {
            humanScore++;
        } else if(result === "Computer!") {
            computerScore++;
        }
    }
    if(humanScore > computerScore) {
        console.log("Human won the game!");
    } else if(computerScore > humanScore) {
        console.log("Computer won the game!");
    } else {
        console.log("The game is a tie!");
    }
}

playGame();