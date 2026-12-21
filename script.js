// Game state

const totalRounds = 20;
const baseUnblurCost = 100;
const unblurCostIncrease = 100;
let unblurCost = baseUnblurCost;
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
const unblurBtn = document.querySelector("#unblur-btn");
const unblurLabel = document.querySelector("#unblur-label");
const unblurCostElement = unblurBtn.querySelector(".cost");

// UI functions

function updateStatus() {
  roundElement.textContent = currentRound;
  scoreElement.textContent = score;
  streakElement.textContent = streak;
  updateUnblurButton();
}

function updateImage() {
  const currentGame = games[currentGameIndex];
  gameImage.src = currentGame.images[currentImageIndex][currentBlurLevel];
  mediaStatus.textContent = `Image ${currentImageIndex + 1} / ${currentGame.images.length}`;
}

function updateUnblurButton() {
  unblurLabel.textContent = `Unblur (${Math.min(currentBlurLevel + 1, 3)}/3)`;
  unblurBtn.disabled = currentBlurLevel >= 3 || score < unblurCost;
  unblurCostElement.textContent = `(-${unblurCost} pts)`;
  unblurCostElement.hidden = currentBlurLevel >= 3;
}

// Game mechanics

function unblurImage() {
  if (currentBlurLevel >= 3 || score < unblurCost) {
    return;
  }
  currentBlurLevel++;
  score -= unblurCost;
  unblurCost += unblurCostIncrease;
  updateImage();
  updateStatus();
}

// Event listeners

unblurBtn.addEventListener("click", unblurImage);

// Initialization

updateStatus();
updateImage();
