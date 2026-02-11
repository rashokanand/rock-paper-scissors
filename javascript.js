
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

/* Get human choice function:
Prompt for input. Options are rock, paper, scissors.
*/
function getHumanChoice() {
    const choice = prompt("Choose rock/paper/scissors!").toLowerCase()
    if (choice =='rock' ||choice =='scissors' ||choice =='paper') {
        return choice
    } 
}
// console.log(getHumanChoice());

/* Write a playGame function encompassing the playRound function and
score variables */

function playGame() {

    //Create score variables to keep track. make them global
    let humanScore = 0, computerScore = 0;

    /* Play round function
    2 arguments - humanchoice and computerchoice.
    determine the winner and print to console.
    increment score based on who won.

    logic = paper beats rock; rock beats scissors, scissors beats paper
    if human choice is paper and computer choice is rock, then human wins.
    console.log(you win, paper beats rock).

    */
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


    // print final scores of human and computer
    console.log("Your score is: " + humanScore);
    console.log("The computer's score is " + computerScore);

}

const buttons = document.querySelectorAll(".options button");
// console.log(buttons);
buttons.forEach(
    (button) => {
        button.addEventListener("click", (e) => console.log(e.target.value))
    }
)


// playGame();
