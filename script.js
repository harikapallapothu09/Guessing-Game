
const number = document.getElementById('number');
const container = document.getElementById('container');
const check = document.getElementById('check');
const giveup = document.getElementById('giveup');
const newgame = document.getElementById('newgame');
const result = document.getElementById('result');
const randomnum = Math.floor(Math.random() * 51);
console.log(randomnum);
var count = 0;

check.addEventListener('click', (event) => {
    const num = Number(number.value);
    if (num < 0 || num > 50 || number.value.trim() === '' || isNaN(num)) {
        alert('Please Enter a Number between 0 and 50')
    }
    number.value = '';

    if (num == randomnum) {

        won();
    }
    else {
        result.innerText = 'You have failed! Try again';
        count++;
        document.getElementById('attemptsmade').innerText = `Attempts Made: ${count}`
    }
})

function won() {
    
    container.classList.add('hide');
    const winnerMessage = document.getElementById('winnerMessage');
    winnerMessage.classList.remove('hide');

}

newgame.addEventListener('click', (event) => {
    location.reload();
})

giveup.addEventListener('click',(event)=>{
    container.classList.add('hide');
    const giveupMesssage = document.getElementById('giveupMessage');
    giveupMesssage.innerText=`The number is ${randomnum}. Better luck next time!`
    giveupMesssage.classList.remove('hide');
})