export class GameManager {
    start(){
        sliceArray();
        shuffle(array);
        render();

        submit.addEventListener("click", () => {
            if(parseInt(number.value) > 1 && parseInt(number.value) < 41 && parseInt(number.value) % 2 === 0)
            {
                gameBoard.innerHTML = "";
                gameStats.slice = parseInt(number.value);
                gameStats.pairs = gameStats.slice / 2;
                gameStats.count = 0;
                Game = GameStatus.NoCardFlipped;
                flippedCards = [];
                if(gameStats.multiplayer)
                {
                    gameStats.p1count = 0;
                    gameStats.p2count = 0;
                    gameStats.player1 = true;
                    gameStats.player2 = false;
                    playerDisplay(); 
                }
                sliceArray();
                shuffle(array);
                render();
            }
        })

        multiplayer.addEventListener("click", () => {
            gameStats.multiplayer = !gameStats.multiplayer
            gameBoard.innerHTML = "";    
            gameStats.count = 0;
            gameStats.p1count = 0;
            gameStats.p2count = 0;
            gameStats.player1 = true;
            gameStats.player2 = false;
            Game = GameStatus.NoCardFlipped;
            flippedCards = [];
            
            if(gameStats.multiplayer)
            {
                playerDisplay();

            }
            else{
                const playerDiv = document.getElementById('player') as HTMLDivElement;
                playerDiv.classList.remove("multi");
            }
            sliceArray();
            shuffle(array);
            render();
        })

        resetButton.addEventListener("click", () => {
            window.location.reload();
        })

    }
}

//interface
interface GameSettings {
    count: number;
    slice: number;
    pairs: number,
    multiplayer: boolean;
    player1: boolean;
    player2: boolean;
    p1count: number;
    p2count: number;
}
const gameStats: GameSettings = {
    count: 0,
    slice: 12,
    pairs: 6,
    multiplayer: false,
    player1: true,
    player2: false,
    p1count: 0,
    p2count: 0,
}

//enums 
enum GameStatus{
    NoCardFlipped,
    OneCardFlipped,
    TwoCardFlipped
}

let Game : GameStatus = GameStatus.NoCardFlipped;

enum Check{
    Match,
    NoMatch
}
let CheckCards : Check = Check.NoMatch;

const symbols: string[] = ['⛩️','⛩️', '🍕', '🍕', '🍾', '🍾', '☣️', '☣️', '🏔️', '🏔️', '🍇', '🍇' ,'🗞️', '🗞️', '🧀', '🧀',
    '🍗', '🍗', '🌶️', '🌶️', '🍳', '🍳', '🌯', '🌯', '🍔', '🍔', '🍟', '🍟', '🍜', '🍜', '🍩', '🍩','🧊', '🧊', '🍦', '🍦',
    '🍣', '🍣', '🥗', '🥗'
];

let array: string[] = [];

//array for clickedCards
let flippedCards: HTMLDivElement[] = [];

const number = document.getElementById('numberOfCards') as HTMLInputElement;
const submit = document.getElementById('submit') as HTMLInputElement;
const multiplayer = document.getElementById('multiplayer') as HTMLButtonElement;
const gameBoard = document.getElementById('game-board') as HTMLDivElement; 
const resetButton = document.getElementById('resetButton') as HTMLDivElement;

function sliceArray()
{
    array = symbols.slice(0, gameStats.slice);
    gameStats.pairs = gameStats.slice/2;
}

//Generic 
function shuffle<T>(symbols: T[]): T[]{
    return symbols.sort(() => Math.random()-0.5);
}

function render ()
{
    array.forEach((element: string) => {
        const card = document.createElement('div');
        card.dataset.symbol = element; //speichern es im objekt mit element
        card.classList.add('card');
        card.addEventListener("click", flipCard);
        gameBoard.appendChild(card);
        console.log("tex");
})
}

//css flip
function flipCardCss(card:HTMLDivElement){
    card.classList.add('flipped');
    card.textContent = card.dataset.symbol || '';
}
//main
function flipCard(event: MouseEvent) {
    //welche Karte
    const card = event.currentTarget as HTMLDivElement;

    if(Game === GameStatus.TwoCardFlipped) return;

    else if(Game === GameStatus.NoCardFlipped && !card.classList.contains('flipped'))
    {
        flipCardCss(card);
        flippedCards[0] = card;  
        Game = GameStatus.OneCardFlipped; 
    }
    else if(Game === GameStatus.OneCardFlipped && !card.classList.contains('flipped'))
    {
        //deb
        if(card === flippedCards[0]) return;
        else{
            Game = GameStatus.TwoCardFlipped;
            flipCardCss(card);
            flippedCards[1] = card;
            check();
            if(gameStats.multiplayer)
            {
                pointsMulti();
                playerDisplay(); 
            }
            else{
                points();
            }

            //check
        }
    }
}

function flipCardMulti(event: MouseEvent) {
    //welche Karte
    const card = event.currentTarget as HTMLDivElement;

    if(Game === GameStatus.TwoCardFlipped) return;

    else if(Game === GameStatus.NoCardFlipped && !card.classList.contains('flipped'))
    {
        flipCardCss(card);
        flippedCards[0] = card;  
        Game = GameStatus.OneCardFlipped; 
    }
    else if(Game === GameStatus.OneCardFlipped && !card.classList.contains('flipped'))
    {
        //deb
        if(card === flippedCards[0]) return;
        else{
            Game = GameStatus.TwoCardFlipped;
            flipCardCss(card);
            flippedCards[1] = card;
            check();
            pointsMulti();
            playerDisplay();
            //check
        }
    }
}

function reset(){

    flippedCards.forEach((card: HTMLDivElement) => {
        card.classList.remove('flipped');
        card.textContent = '';
    });
    flippedCards = [];
}

function check() {
    if(flippedCards[0].dataset.symbol === flippedCards[1].dataset.symbol)
    {
        CheckCards = Check.Match;
        flippedCards = [];
        Game = GameStatus.NoCardFlipped;
    }
    else
    {
        setTimeout(() => {
            reset();
            Game = GameStatus.NoCardFlipped;
        }, 350);        

        CheckCards = Check.NoMatch;
        if(gameStats.multiplayer)
        {
            if(gameStats.player1)
            {
                gameStats.player2 = true;
                gameStats.player1 = false;  
            }
            else
            {
                gameStats.player2 = false;
                gameStats.player1 = true;                
            }
  
        }
    }
}

function points()
{
    if(CheckCards === Check.Match)
    {
        ++gameStats.count;
        if(gameStats.count === gameStats.pairs)
        {
            const end = document.getElementById('endGame') as HTMLDivElement;
            end.classList.add('end');
        }
    }
}

function pointsMulti()
{
    if(CheckCards === Check.Match)
    {
        if(gameStats.player1)
        {
            ++gameStats.p1count;
        }
        else{
            ++gameStats.p2count;
        }

        if(gameStats.p1count + gameStats.p2count === gameStats.pairs)
        {
            if(gameStats.p1count > gameStats.p2count)
            {
                const endGame = document.getElementById('endGameP1') as HTMLDivElement;
                endGame.classList.add('end'); 
            }
            else{
                const endGame = document.getElementById('endGameP2') as HTMLDivElement;
                endGame.classList.add('end'); 
            }
        }
    }
}
function playerDisplay()
{
    const playerDiv = document.getElementById('player') as HTMLDivElement;
    const currentPlayer = document.getElementById('currentPlayer') as HTMLHeadingElement;
    const p1 = document.getElementById('player1') as HTMLHeadingElement;
    const p2 = document.getElementById('player2') as HTMLHeadingElement;
    
    playerDiv.classList.add("multi");
    p1.textContent = "Player 1: " + gameStats.p1count;
    p2.textContent = "Player 2: " + gameStats.p2count;

    if(gameStats.player1)
    {
        currentPlayer.textContent = "Current Player: Player 1";
    }
    else
    {
        currentPlayer.textContent = "Current Player: Player 2";
    }
    
    
}



