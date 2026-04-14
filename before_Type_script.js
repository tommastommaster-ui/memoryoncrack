let count = 0;
//Task 1
const symbols = ['⛩️','⛩️', '🍕', '🍕', '🍾', '🍾', '☣️', '☣️', '🏔️', '🏔️', '🍇', '🍇' ];

//Task 2 shuffle + rendering
function shuffle(array)
{
    array.sort(() => Math.random()- 0.5);
}
shuffle(symbols);

//rendering

const gameBoard = document.getElementById('game-board');


symbols.forEach(element => {
    const card = document.createElement('div');
    card.dataset.element = element;
    card.classList.add('card');
    card.addEventListener("click", flipCard);
    gameBoard.appendChild(card);
});

//Task 3 flip Logic
block = false;

let flippedCards = [];
function flipCard(event)
{
    if(block) return;

    if(flippedCards.length == 0)
    {
        const card = event.target;
        card.classList.add('flipped');
        card.textContent = card.dataset.element;
        flippedCards.push(card);
    }
    else{
        const card = event.target;
        if(flippedCards[0] === card)
        {
            return;
        }
        card.classList.add('flipped');
        card.textContent = card.dataset.element;
        flippedCards.push(card);
        block = true;
    }

    if(flippedCards.length == 2)
    {
        if(flippedCards[0].textContent === flippedCards[1].textContent)
        {
            flippedCards=[];
            block = false;
            ++count;
            if(count === 6)
            {
                const endGame = document.getElementById('endGame');
                endGame.classList.add('end');
            }
        }
        else 
        {
            setTimeout(() => {
                flippedCards[0].classList.remove('flipped');
                flippedCards[1].classList.remove('flipped');
                flippedCards[0].textContent = '';
                flippedCards[1].textContent = '';
                flippedCards = [];
                block = false;
            }, 300);
        }
    }
}

const reset = document.getElementById('resetButton');
reset.addEventListener("click", () => {
    window.location.reload();
})