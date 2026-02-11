
function getComputerChoice() {
    //Generate random number between 0 and 2
    const rnum = Math.floor(Math.random() * 3);
    
    //return choice
    switch (rnum) {
        case 0: return "rock";
        case 1: return "scissors";
        case 2: return "paper";
    }
}

let humanScore = 0, computerScore = 0;

function playRound(humanChoice, computerChoice) {
    // computer choice is rock
    if (humanChoice == 'rock' && computerChoice == 'rock') {
        console.log("It's a tie");
    } else if (humanChoice == 'scissors' && computerChoice == 'rock') {
        console.log("You lose. rock beats scissors");
        computerScore++;
    } else if (humanChoice == 'paper' && computerChoice == 'rock') {
        console.log("You win. paper beats rock");
        humanScore++;
    } //computer choice is paper
    else if (humanChoice == 'rock' && computerChoice == 'paper') {
        console.log("You lose. paper beats rock");
        computerScore++;
    } else if (humanChoice == 'scissors' && computerChoice == 'paper') {
        console.log("You win. scissors beats paper");
        humanScore++;
    } else if (humanChoice == 'paper' && computerChoice == 'paper') {
        console.log("it's a tie");
    } //computer choice is scissors
    else if (humanChoice == 'rock' && computerChoice == 'scissors') {
        console.log("You win. rock beats scissors");
        humanScore++;
    } else if (humanChoice == 'scissors' && computerChoice == 'scissors') {
        console.log("it's a tie");
    } else if (humanChoice == 'paper' && computerChoice == 'scissors') {
        console.log("You lose. scissors beats paper");
        computerScore++;
    }
}


const buttons = document.querySelectorAll(".options button");
// event.target.value is the humanChoice
buttons.forEach(
    (button) => {
        button.addEventListener("click", (e) => {
            
            const humanChoice = e.target.value;
            const computerChoice = getComputerChoice();
            playRound(humanChoice, computerChoice);
        })
    }
)


// playGame();
