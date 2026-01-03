let choices = document.querySelectorAll('.choice');
let scores = document.querySelectorAll('.score');
let msg= document.querySelector('#message');
let playerScore = document.querySelector('#player-score')
let computerScore = document.querySelector('#comp-score')
      

choices.forEach(choice => {
    choice.addEventListener('click', () => {
        let playerChoice= choice.getAttribute('id');
        playGame(playerChoice);
    });
});

let getCompChoice = () => {
    let choiceArray = ['rock', 'paper', 'scissors'];
    let randomIndex = Math.floor(Math.random() * 3);
    return choiceArray[randomIndex];
};

let playGame = (playerChoice) => {
    let computerChoice = getCompChoice();
    if(playerChoice === computerChoice){
        msg.innerText = "It's a tie!";
        msg.style.color = "black";
    }

    else if((playerChoice === 'rock' && computerChoice === 'scissors') ||
            (playerChoice === 'paper' && computerChoice === 'rock') ||
            (playerChoice === 'scissors' && computerChoice === 'paper')){
        playerScore.innerText ++;
        msg.innerText = "You win! " + playerChoice + " beats " + computerChoice;
        msg.style.color = "green";
    }
    else{
        computerScore.innerText ++;
        msg.innerText = "Computer wins! " + computerChoice + " beats " + playerChoice;
        msg.style.color = "red";
    }
};

