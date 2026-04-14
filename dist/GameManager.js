export class GameManager {
    start() {
        sliceArray();
        shuffle(array);
        render();
        submit.addEventListener("click", () => {
            if (parseInt(number.value) > 1 && parseInt(number.value) < 41 && parseInt(number.value) % 2 === 0) {
                gameBoard.innerHTML = "";
                gameStats.slice = parseInt(number.value);
                gameStats.pairs = gameStats.slice / 2;
                gameStats.count = 0;
                Game = GameStatus.NoCardFlipped;
                flippedCards = [];
                if (gameStats.multiplayer) {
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
        });
        multiplayer.addEventListener("click", () => {
            gameStats.multiplayer = !gameStats.multiplayer;
            gameBoard.innerHTML = "";
            gameStats.count = 0;
            gameStats.p1count = 0;
            gameStats.p2count = 0;
            gameStats.player1 = true;
            gameStats.player2 = false;
            Game = GameStatus.NoCardFlipped;
            flippedCards = [];
            if (gameStats.multiplayer) {
                playerDisplay();
            }
            else {
                const playerDiv = document.getElementById('player');
                playerDiv.classList.remove("multi");
            }
            sliceArray();
            shuffle(array);
            render();
        });
        resetButton.addEventListener("click", () => {
            window.location.reload();
        });
    }
}
const gameStats = {
    count: 0,
    slice: 12,
    pairs: 6,
    multiplayer: false,
    player1: true,
    player2: false,
    p1count: 0,
    p2count: 0,
};
//enums 
var GameStatus;
(function (GameStatus) {
    GameStatus[GameStatus["NoCardFlipped"] = 0] = "NoCardFlipped";
    GameStatus[GameStatus["OneCardFlipped"] = 1] = "OneCardFlipped";
    GameStatus[GameStatus["TwoCardFlipped"] = 2] = "TwoCardFlipped";
})(GameStatus || (GameStatus = {}));
let Game = GameStatus.NoCardFlipped;
var Check;
(function (Check) {
    Check[Check["Match"] = 0] = "Match";
    Check[Check["NoMatch"] = 1] = "NoMatch";
})(Check || (Check = {}));
let CheckCards = Check.NoMatch;
const symbols = ['⛩️', '⛩️', '🍕', '🍕', '🍾', '🍾', '☣️', '☣️', '🏔️', '🏔️', '🍇', '🍇', '🗞️', '🗞️', '🧀', '🧀',
    '🍗', '🍗', '🌶️', '🌶️', '🍳', '🍳', '🌯', '🌯', '🍔', '🍔', '🍟', '🍟', '🍜', '🍜', '🍩', '🍩', '🧊', '🧊', '🍦', '🍦',
    '🍣', '🍣', '🥗', '🥗'
];
let array = [];
//array for clickedCards
let flippedCards = [];
const number = document.getElementById('numberOfCards');
const submit = document.getElementById('submit');
const multiplayer = document.getElementById('multiplayer');
const gameBoard = document.getElementById('game-board');
const resetButton = document.getElementById('resetButton');
function sliceArray() {
    array = symbols.slice(0, gameStats.slice);
    gameStats.pairs = gameStats.slice / 2;
}
//Generic 
function shuffle(symbols) {
    return symbols.sort(() => Math.random() - 0.5);
}
function render() {
    array.forEach((element) => {
        const card = document.createElement('div');
        card.dataset.symbol = element; //speichern es im objekt mit element
        card.classList.add('card');
        card.addEventListener("click", flipCard);
        gameBoard.appendChild(card);
        console.log("tex");
    });
}
//css flip
function flipCardCss(card) {
    card.classList.add('flipped');
    card.textContent = card.dataset.symbol || '';
}
//main
function flipCard(event) {
    //welche Karte
    const card = event.currentTarget;
    if (Game === GameStatus.TwoCardFlipped)
        return;
    else if (Game === GameStatus.NoCardFlipped && !card.classList.contains('flipped')) {
        flipCardCss(card);
        flippedCards[0] = card;
        Game = GameStatus.OneCardFlipped;
    }
    else if (Game === GameStatus.OneCardFlipped && !card.classList.contains('flipped')) {
        //deb
        if (card === flippedCards[0])
            return;
        else {
            Game = GameStatus.TwoCardFlipped;
            flipCardCss(card);
            flippedCards[1] = card;
            check();
            if (gameStats.multiplayer) {
                pointsMulti();
                playerDisplay();
            }
            else {
                points();
            }
            //check
        }
    }
}
function flipCardMulti(event) {
    //welche Karte
    const card = event.currentTarget;
    if (Game === GameStatus.TwoCardFlipped)
        return;
    else if (Game === GameStatus.NoCardFlipped && !card.classList.contains('flipped')) {
        flipCardCss(card);
        flippedCards[0] = card;
        Game = GameStatus.OneCardFlipped;
    }
    else if (Game === GameStatus.OneCardFlipped && !card.classList.contains('flipped')) {
        //deb
        if (card === flippedCards[0])
            return;
        else {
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
function reset() {
    flippedCards.forEach((card) => {
        card.classList.remove('flipped');
        card.textContent = '';
    });
    flippedCards = [];
}
function check() {
    if (flippedCards[0].dataset.symbol === flippedCards[1].dataset.symbol) {
        CheckCards = Check.Match;
        flippedCards = [];
        Game = GameStatus.NoCardFlipped;
    }
    else {
        setTimeout(() => {
            reset();
            Game = GameStatus.NoCardFlipped;
        }, 350);
        CheckCards = Check.NoMatch;
        if (gameStats.multiplayer) {
            if (gameStats.player1) {
                gameStats.player2 = true;
                gameStats.player1 = false;
            }
            else {
                gameStats.player2 = false;
                gameStats.player1 = true;
            }
        }
    }
}
function points() {
    if (CheckCards === Check.Match) {
        ++gameStats.count;
        if (gameStats.count === gameStats.pairs) {
            const end = document.getElementById('endGame');
            end.classList.add('end');
        }
    }
}
function pointsMulti() {
    if (CheckCards === Check.Match) {
        if (gameStats.player1) {
            ++gameStats.p1count;
        }
        else {
            ++gameStats.p2count;
        }
        if (gameStats.p1count + gameStats.p2count === gameStats.pairs) {
            if (gameStats.p1count > gameStats.p2count) {
                const endGame = document.getElementById('endGameP1');
                endGame.classList.add('end');
            }
            else {
                const endGame = document.getElementById('endGameP2');
                endGame.classList.add('end');
            }
        }
    }
}
function playerDisplay() {
    const playerDiv = document.getElementById('player');
    const currentPlayer = document.getElementById('currentPlayer');
    const p1 = document.getElementById('player1');
    const p2 = document.getElementById('player2');
    playerDiv.classList.add("multi");
    p1.textContent = "Player 1: " + gameStats.p1count;
    p2.textContent = "Player 2: " + gameStats.p2count;
    if (gameStats.player1) {
        currentPlayer.textContent = "Current Player: Player 1";
    }
    else {
        currentPlayer.textContent = "Current Player: Player 2";
    }
}
