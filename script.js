// Create a new function named getComputerChoice.

// Write the code so that getComputerChoice will randomly,
// return one of the following string values: “rock”, “paper” or “scissors”,
// (manipulating Math.random method for this).

function getComputerChoice(){
  let rps = Math.floor(Math.random() * 3) 
   if (rps === 0 ) return "rock";

   else if ( rps === 1) return "paper";

   else return "scissors"
}

// Create a new function named getHumanChoice.
// Write the code so that getHumanChoice will,
// return one of the valid choices depending on what the user inputs
// assuming the user always enters a valid choice(no reprompting)

function getHumanChoice(){
    let choose = prompt("Enter your choice: rock, paper, or scissors")
    return choose.toLowerCase().trim()
}


// Create two new variables named humanScore and computerScore in the global scope.
// Initialize those variables with the value of 0.



// Create a new function named playRound.
// Define two parameters for playRound: humanChoice and computerChoice. 
// Use these two parameters to take the human and computer choices as arguments.
// Make your function’s humanChoice parameter case-insensitive so that players can input “rock”, “ROCK”, “RocK”, or other variations.
// Write the code for your playRound function to console.log a string value representing the round winner, such as: “You lose! Paper beats Rock”.
// Increment the humanScore or computerScore variable based on the round winner.



function playGame(){
    let humanScore = 0;
    let computerScore = 0;

    let rock = document.createElement("button")
    let paper = document.createElement("button")
    let scissors = document.createElement("button")

    rock.textContent = "ROCK"
    paper.textContent = "PAPER"
    scissors.textContent = "SCISSORS"

    let results = document.querySelector("#results")

    results.before(rock)
    results.before(paper)
    results.before(scissors)

    let score = document.createElement("div")
    scissors.after(score)
    
    let gameOver = document.createElement("div")
    results.after(gameOver)

    let choice = document.createElement("div")
    rock.before(choice)

    function playRound(humanChoice, computerChoice){
    choice.textContent = `You choose: ${humanChoice} | Computer chooses: ${computerChoice}`

    if (humanChoice === computerChoice) {
        results.textContent = 'Its a tie!'
        score.textContent = `Score - You ${humanScore} : Computer ${computerScore}`
        return;
    }
        
    
   if ( (humanChoice === "rock" && computerChoice === "scissors") ||
        (humanChoice === "paper" && computerChoice === "rock") ||
        (humanChoice === "scissors" && computerChoice === "paper") ){
    results.textContent = (`${humanChoice} beats ${computerChoice}, You win!`);
    humanScore++;
   }

   else  {
    results.textContent = (`${computerChoice} beats ${humanChoice}, You lose!`);
   computerScore++;
}
    
   score.textContent = (`Score - You ${humanScore} : Computer ${computerScore}`)

   

if (humanScore === 5 || computerScore === 5){
        gameOver.textContent = ` GAME OVER : Final Score - You: ${humanScore}, Computer: ${computerScore}`
        
    if (humanScore > computerScore) results.textContent = "You won the game!";
    
    else if (computerScore > humanScore) results.textContent = "You lost the game";
    
    else results.textContent = "It was a tie";

    rock.disabled = true
    paper.disabled = true
    scissors.disabled = true
    }
}

    rock.addEventListener("click", (e) => {
        playRound("rock", getComputerChoice())
    })
    paper.addEventListener("click", (e) => {
        playRound("paper", getComputerChoice())
    })
    scissors.addEventListener("click", (e) => {
        playRound("scissors", getComputerChoice())
    })

    
}
playGame();