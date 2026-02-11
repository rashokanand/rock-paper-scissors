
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
const results = document.querySelector(".results");
const choices = document.querySelector(".choices");

const runningTotals = document.createElement("p");
choices.parentNode.appendChild(runningTotals);


function playRound(humanChoice, computerChoice) {
    // computer choice is rock
    if (humanChoice == 'rock' && computerChoice == 'rock') {
        results.textContent = "It's a tie";
    } else if (humanChoice == 'scissors' && computerChoice == 'rock') {
        results.textContent = "You lose. rock beats scissors";
        computerScore++;
    } else if (humanChoice == 'paper' && computerChoice == 'rock') {
        results.textContent = "You win. paper beats rock";
        humanScore++;
    } //computer choice is paper
    else if (humanChoice == 'rock' && computerChoice == 'paper') {
        results.textContent = "You lose. paper beats rock";
        computerScore++;
    } else if (humanChoice == 'scissors' && computerChoice == 'paper') {
        results.textContent = "You win. scissors beats paper";
        humanScore++;
    } else if (humanChoice == 'paper' && computerChoice == 'paper') {
        results.textContent = "it's a tie";
    } //computer choice is scissors
    else if (humanChoice == 'rock' && computerChoice == 'scissors') {
        results.textContent = "You win. rock beats scissors";
        humanScore++;
    } else if (humanChoice == 'scissors' && computerChoice == 'scissors') {
        results.textContent = "it's a tie";
    } else if (humanChoice == 'paper' && computerChoice == 'scissors') {
        results.textContent = "You lose. scissors beats paper";
        computerScore++;
    }
}


const buttons = document.querySelectorAll(".options button");
// event.target.value is the humanChoice
buttons.forEach(
    (button) => {
        button.addEventListener("click", (e) => {
            finalMsg.remove();

            const humanChoice = e.target.value;
            choices.textContent = "Your Choice: " + humanChoice;
            const computerChoice = getComputerChoice();
            choices.textContent += " and computer's choice: " + computerChoice;
            playRound(humanChoice, computerChoice);

            runningTotals.textContent = `Your score: ${humanScore}; Computer score: ${computerScore}`

            if (humanScore == 5 || computerScore == 5) {
                runningTotals.textContent += (humanScore == 5)? " You win!": " Computer wins!";
                humanScore = 0, computerScore = 0;

                runningTotals.parentNode.appendChild(finalMsg);
            }
            
        })
    }
)

const finalMsg = document.createElement("h2");
finalMsg.textContent = "Game Over! Play again?";


// playGame();
