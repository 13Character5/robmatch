import {
    saveScore
} from "./assets/js/signin.js";

// Get HTML elements
const usernameInput = document.getElementById("username");
const startButton = document.getElementById("startButton");
const game = document.getElementById("game");
const timerDisplay = document.getElementById("timer");
const lifeDisplay = document.getElementById("lives");
const difficultySelect = document.getElementById("difficulty");

// Original cards
function generateCards() {
    let ogCards = [];
    let amount = (difficultySelect.selectedIndex + 3) ** 2;
    let step = 1.0;
    for (let i = 0; i < amount; i++) {
        ogCards[i] = Math.floor(step);
        step += .5;
    }
    if (amount % 2 != 0) {
        ogCards.pop();
    }
    return ogCards;
}

// Game variables
let cards = [];
let firstCard = null;
let secondCard = null;
let matches = 0;
let mismatches = 0;
let seconds = 300;
let timerStarted = false;
let timer = null;
let gameOver = true;
let playerUsername = "";

// Fisher-Yates Shuffle Algorithm
function fisherYatesShuffle(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        // Swap the two cards
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
}

// Start a new game
function startGame() {
    playerUsername = usernameInput.value.trim().toUpperCase();
    // Check username
    if (!/^[A-Z]{3}$/.test(playerUsername)) {
        alert("Please enter exactly 3 letters for your username!");
        usernameInput.focus();
        return;
    }
    // Reset game variables
    clearInterval(timer);

    seconds = 300;
    matches = 0;
    mismatches = 0;

    firstCard = null;
    secondCard = null;

    timerStarted = false;
    gameOver = false;

    timerDisplay.textContent = seconds;

    // Shuffle a fresh copy of the original cards
    let originalCards = generateCards()
    cards = fisherYatesShuffle([...originalCards]);
    console.log(cards);

    // Clear the old cards
    game.innerHTML = "";
    let cardStep = 0;
    // Display shuffled cards
    cards.forEach((play) => {
        cardStep++;
        const card = document.createElement("button");

        card.className = "card";
        card.textContent = play;
        let finishedSpawn = false;
        let cardTimer = setInterval(() => {
            if (!finishedSpawn) {
                finishedSpawn = true;
                card.textContent = "?";
            }
        }, 1000);

        card.onclick = function() {

            if (gameOver) return;
            if (card.textContent !== "?") return;
            if (secondCard !== null) return;

            startTimer();

            card.textContent = play;

            if (firstCard === null) {
                firstCard = card;
            } else {
                secondCard = card;
                if (firstCard.textContent === secondCard.textContent) {

                    matches++;

                    firstCard = null;
                    secondCard = null;

                    // Check if all pairs are matched
                    if (matches === cards.length / 2) {

                        clearInterval(timer);
                        gameOver = true;

                        saveScore(playerUsername, seconds, matches, mismatches).then(() => {
                                alert("Congratulations, " + playerUsername + "!\n" + "You won!\n" + "Time remaining: " + seconds + " seconds\n" + "Your score: " + seconds + "\nScore saved successfully!");
                            })
                            .catch((error) => {
                                console.error(error);
                                alert("You won, but your score could not be saved.");
                            });
                    }
                } else {
                    setTimeout(() => {
                        if (mismatches >= 3) {
                            gameOver = true;

                        } else {
                            mismatches++;
                        }
                        lifeDisplay.textContent = 4 - mismatches;
                        firstCard.textContent = "?";
                        secondCard.textContent = "?";
                        firstCard = null;
                        secondCard = null;
                    }, 1000);
                }
            }
        };

        game.appendChild(card);
        if (cardStep === difficultySelect.selectedIndex + 3) {
            game.appendChild(document.createElement("br"));
            cardStep = 0;
        }

    });

    startButton.disabled = true;
}

// Start timer when first card is clicked
function startTimer() {
    if (!timerStarted) {
        timerStarted = true;
        timer = setInterval(() => {
            if (!gameOver) {
                seconds--;
            } else {
                clearInterval(timer);
                startButton.disabled = false;
                alert("You used all your attempts. You lost!");
                lifeDisplay.textContent = 0;
            }
            timerDisplay.textContent = seconds;
            if (seconds <= 0 && !gameOver) {
                clearInterval(timer);
                gameOver = true;
                startButton.disabled = false;
                alert("Time's up! You lost!");
            }
        }, 1000);
    }
}

// Connect Start Game button
startButton.addEventListener("click", startGame);
