let humanScore = 0;
let computerScore = 0;

function playRound(humanChoice, computerChoice) {

    humanChoice = humanChoice.toLowerCase();
    if(humanChoice === computerChoice) {
        return "It's a tie!";
    } else if((humanChoice === "rock" && computerChoice === "scissors")) {
        humanScore++;
        return "You win this round!, rock beats scissors!";
    } else if(humanChoice === "paper" && computerChoice === "rock") {
        humanScore++;
        return "You win this round!, paper beats rock!";
    } else if(humanChoice === "scissors" && computerChoice === "paper") {
        humanScore++;
        return "You win this round!, scissors beats paper!";
    } else if(humanChoice === "rock" && computerChoice === "paper") {
        computerScore++;
        return "Computer wins this round!, paper beats rock!";
    } else if(humanChoice === "paper" && computerChoice === "scissors") {
        computerScore++;
        return "Computer wins this round!, scissors beats paper!";
    } else if(humanChoice === "scissors" && computerChoice === "rock") {
        computerScore++;
        return "Computer wins this round!, rock beats scissors!";

    }
}

let humanChoice = getHumanChoice();
let computerChoice = getComputerChoice();
let result = playRound(humanChoice, computerChoice);
console.log(result);
console.log(`Human Score: ${humanScore}`);
console.log(`Computer Score: ${computerScore}`);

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