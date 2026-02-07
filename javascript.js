console.log("Hello World!");

//Get computer choice
/*
Pseudocode:
function desc:
First I need to get a random number that gives max of 3 values.
Each value should be mapped to one of Rock/Paper/Scissors.
When the function is run, the return value must be one of the options.

GET random number between 0 and 2
SWITCH random number
    CASE 0: return Rock
    CASE 1: return paper
    CASE 2: return Scissors
Break
*/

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
// console.log(getComputerChoice());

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

    /* play 5 rounds and print the scores.
    write a function to take humanChoice and computerChoice and pass to playRound
    */

    function executeRound() {
        playRound(getHumanChoice(),getComputerChoice());
    }

    //play round for 5 times
    executeRound();
    executeRound();
    executeRound();
    executeRound();
    executeRound();

    // print final scores of human and computer
    console.log("Your score is: " + humanScore);
    console.log("The computer's score is " + computerScore);

}

playGame();

// playRound(getHumanChoice(),getComputerChoice());
// console.log("human score is" + humanScore);
// console.log("computer score is " + computerScore);

// const humanSelection = getHumanChoice();
// const computerSelection = getComputerChoice();
// playRound(humanSelection, computerSelection);
