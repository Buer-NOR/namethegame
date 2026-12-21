// Game state

const totalRounds = 20;
let currentRound = 1;
let score = 10000;
let streak = 0;
let currentGameIndex = 0;
let currentImageIndex = 0;
let currentBlurLevel = 0;
let guessCount = 0;

// DOM elements

const roundElement = document.querySelector("#current-round");
const scoreElement = document.querySelector("#score");
const streakElement = document.querySelector("#streak");
const gameImage = document.querySelector("#game-image");
const mediaStatus = document.querySelector("#media-status");

// UI functions

function updateStatus() {
  roundElement.textContent = currentRound;
  scoreElement.textContent = score;
  streakElement.textContent = streak;
}

function updateImage() {
  const currentGame = games[currentGameIndex];
  gameImage.src = currentGame.images[currentImageIndex][currentBlurLevel];
  mediaStatus.textContent = `Image ${currentImageIndex + 1} / ${currentGame.images.length}`;
}

// Initialization

updateStatus();
updateImage();
