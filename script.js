function getComputerChoice() {
    switch(Math.floor(Math.random() * 3) + 1) {
        case 1:
            return 'Rock'
        case 2:
            return 'Paper'
        case 3:
            return 'Scissors'
    }
}

function playRound(computerChoice, humanChoice)
 {
    choice.textContent = `Computer choice: ${computerChoice} | Human choice: ${humanChoice} `;

    if(computerChoice === humanChoice) {
        result.textContent = `Draw! ${computerChoice} vs ${humanChoice}`;
    } else if(
    (humanChoice === 'Rock' && computerChoice === 'Scissors') || 
    (humanChoice === 'Scissors' && computerChoice === 'Paper') || 
    (humanChoice === 'Paper' && computerChoice === 'Rock')) {
        result.textContent = `Player win! ${humanChoice} beats ${computerChoice}`
        humanScore++;
    } else {
        result.textContent = `Computer win! ${computerChoice} beats ${humanChoice}`
        computerScore++;
    }

    if(humanScore >=5 || computerScore >= 5) {
        const message = humanScore > computerScore ? "You won!" : " You lost!";
        alert(message);
        humanScore = 0;
        computerScore = 0;
    }
}

const updateScore = () => score.textContent = `Computer score: ${computerScore} | Human score: ${humanScore} `;

let humanScore = 0;
let computerScore = 0;

const rockButton = document.createElement('button');
rockButton.textContent = 'Rock';

const paperButton = document.createElement('button');
paperButton.textContent = 'Paper';

const scissorsButton = document.createElement('button');
scissorsButton.textContent = 'Scissors';

const score = document.createElement('div');
score.textContent = `Computer score: ${computerScore} | Human score: ${humanScore} `;
const choice = document.createElement('p');
const result = document.createElement('p');


const wrapper = document.createElement('div');
wrapper.appendChild(rockButton);
wrapper.appendChild(paperButton);
wrapper.appendChild(scissorsButton);
wrapper.addEventListener('click', function(e) {
    const computerChoice = getComputerChoice();
    const humanChoice = e.target.textContent;
    playRound(computerChoice, humanChoice);
    updateScore();
});

const body = document.querySelector('body');

body.appendChild(score);
body.appendChild(choice);
body.appendChild(result);
body.appendChild(wrapper);
