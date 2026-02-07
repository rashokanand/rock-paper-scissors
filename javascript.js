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
    const choice = prompt("Choose rock/paper/scissors!")
    if (choice =='rock' ||choice =='scissors' ||choice =='paper') {
        return choice
    } 
}
// console.log(getHumanChoice());