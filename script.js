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
    console.clear();
    console.log(
        `Computer choice: ${computerChoice} | Human choice: ${humanChoice} `);

    if(computerChoice === humanChoice) {
        console.log(`Draw! ${computerChoice} vs ${humanChoice}`);
    } else if(
    (humanChoice === 'Rock' && computerChoice === 'Scissors') || 
    (humanChoice === 'Scissors' && computerChoice === 'Paper') || 
    (humanChoice === 'Paper' && computerChoice === 'Rock')) {
        console.log(`Player win! ${humanChoice} beats ${computerChoice}`);
        humanScore++;
    } else {
        console.log(`Computer win! ${computerChoice} beats ${humanChoice}`);
        computerScore++;
    }
}


let humanScore = 0;
let computerScore = 0;

const rockButton = document.createElement('button');
rockButton.textContent = 'Rock';

const paperButton = document.createElement('button');
paperButton.textContent = 'Paper';

const scissorsButton = document.createElement('button');
scissorsButton.textContent = 'Scissors';

const wrapper = document.createElement('div');
wrapper.appendChild(rockButton);
wrapper.appendChild(paperButton);
wrapper.appendChild(scissorsButton);
wrapper.addEventListener('click', function(e) {
    const computerChoice = getComputerChoice();
    const humanChoice = e.target.textContent;
    playRound(computerChoice, humanChoice)
});

const body = document.querySelector('body');
body.appendChild(wrapper);
