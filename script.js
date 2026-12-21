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
let guessCount = 0;
let highestUnlockedImageIndex = 0;
let imageBlurLevels = [0, 0, 0];
const baseNextImageCost = 100;
const nextImageCostIncrease = 100;
let nextImageCost = baseNextImageCost;

// DOM elements

const roundElement = document.querySelector("#current-round");
const scoreElement = document.querySelector("#score");
const streakElement = document.querySelector("#streak");
const gameImage = document.querySelector("#game-image");
const mediaStatus = document.querySelector("#media-status");
const unblurBtn = document.querySelector("#unblur-btn");
const unblurLabel = document.querySelector("#unblur-label");
const unblurCostElement = unblurBtn.querySelector(".cost");
const nextImageBtn = document.querySelector("#next-image-btn");
const previousImageBtn = document.querySelector("#previous-image-btn");
const nextImageCostElement = nextImageBtn.querySelector(".cost");

// UI functions

function updateStatus() {
  roundElement.textContent = currentRound;
  scoreElement.textContent = score;
  streakElement.textContent = streak;
  updateUnblurButton();
  updateNavigationButtons();
}

function updateImage() {
  const currentGame = games[currentGameIndex];
  const currentBlurLevel = imageBlurLevels[currentImageIndex];
  gameImage.src = currentGame.images[currentImageIndex][currentBlurLevel];
  mediaStatus.textContent = `Image ${currentImageIndex + 1} / ${currentGame.images.length}`;
}

function updateUnblurButton() {
  const currentBlurLevel = imageBlurLevels[currentImageIndex];
  unblurLabel.textContent = `Unblur (${Math.min(currentBlurLevel + 1, 3)}/3)`;
  unblurBtn.disabled = currentBlurLevel >= 3 || score < unblurCost;
  unblurCostElement.textContent = `(-${unblurCost} pts)`;
  unblurCostElement.hidden = currentBlurLevel >= 3;
}

function updateNavigationButtons() {
  const currentGame = games[currentGameIndex];
  const isLastImage = currentImageIndex >= currentGame.images.length - 1;
  const requiresPurchase = currentImageIndex === highestUnlockedImageIndex;
  previousImageBtn.disabled = currentImageIndex <= 0;
  nextImageBtn.disabled =
    isLastImage || (requiresPurchase && score < nextImageCost);
  nextImageCostElement.textContent = `(-${nextImageCost} pts)`;
  nextImageCostElement.hidden = !requiresPurchase || isLastImage;
}

// Game mechanics

function unblurImage() {
  const currentBlurLevel = imageBlurLevels[currentImageIndex];
  if (currentBlurLevel >= 3 || score < unblurCost) {
    return;
  }
  imageBlurLevels[currentImageIndex]++;
  score -= unblurCost;
  unblurCost += unblurCostIncrease;
  updateImage();
  updateStatus();
}

function nextImage() {
  const currentGame = games[currentGameIndex];
  if (currentImageIndex >= currentGame.images.length - 1) {
    return;
  }
  if (currentImageIndex === highestUnlockedImageIndex) {
    if (score < nextImageCost) {
      return;
    }

    score -= nextImageCost;
    nextImageCost += nextImageCostIncrease;
    highestUnlockedImageIndex++;
  }

  currentImageIndex++;
  updateImage();
  updateStatus();
}

function previousImage() {
  if (currentImageIndex <= 0) {
    return;
  }
  currentImageIndex--;
  updateImage();
  updateStatus();
}

// Event listeners

unblurBtn.addEventListener("click", unblurImage);
nextImageBtn.addEventListener("click", nextImage);
previousImageBtn.addEventListener("click", previousImage);

// Initialization

updateStatus();
updateImage();
