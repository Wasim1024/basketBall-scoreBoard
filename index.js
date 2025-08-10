const homeScore = document.querySelector('.home-score');
const awayScore = document.querySelector('.away-score');
const homeButtons = document.querySelectorAll('.home-div .btn button');
const awayButtons = document.querySelectorAll('.away-div .btn button');

homeButtons.forEach(button => {
    button.addEventListener('click', () => {
        const points = parseInt(button.textContent);
        homeScore.textContent = parseInt(homeScore.textContent) + points;
    });
});

awayButtons.forEach(button => {
    button.addEventListener('click', function() {
        const points = parseInt(button.textContent);
        awayScore.textContent = parseInt(awayScore.textContent) + points;
    });
});

const clearButton = document.querySelector('.clear-btn');
clearButton.addEventListener('click', () => {
    homeScore.textContent = '0';
    awayScore.textContent = '0';
});