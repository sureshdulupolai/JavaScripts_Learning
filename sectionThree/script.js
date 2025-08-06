let secretNumber = Math.trunc(Math.random()*20)+1;
console.log('secret nymber:', secretNumber);

let score = 0;
let highScore = 0;

const displayMessage = function (message) {
    document.querySelector('.message').textContent = message;
};

document.querySelector('.check').addEventListener('click', function(){
    
    const guess = Number(document.querySelector('.guess').value);
    console.log(guess);
    
    if (!guess) {
        displayMessage('😞 No Number!');

    }else if (guess === secretNumber) {
        displayMessage('😄 Correct Answer');
        document.querySelector('.number').textContent = secretNumber;
        document.querySelector('body').style.backgroundColor ='#60b347';
        document.querySelector('.number').style.width = '30rem';

    }else if (guess !== secretNumber) {
        displayMessage('🤦‍♀️ Wrong Answer');       
    }

});

