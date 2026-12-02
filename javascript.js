let humanScore = 0;
let computerScore = 0;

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