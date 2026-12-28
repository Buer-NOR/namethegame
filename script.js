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
const zoomCost = 100;
let isZoomUnlocked = false;
const zoomFactor = 3;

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
const unlockZoomBtn = document.querySelector("#unlock-zoom-btn");
const magnifierLens = document.querySelector("#magnifier-lens");
const zoomCostElement = unlockZoomBtn.querySelector(".cost");

// UI functions

function updateStatus() {
  roundElement.textContent = currentRound;
  scoreElement.textContent = score;
  streakElement.textContent = streak;
  updateUnblurButton();
  updateNavigationButtons();
  updateZoomButton();
}

function updateImage() {
  hideMagnifier();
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

function updateZoomButton() {
  unlockZoomBtn.disabled = isZoomUnlocked || score < zoomCost;
  zoomCostElement.textContent = `(-${zoomCost} pts)`;
  zoomCostElement.hidden = isZoomUnlocked;
}

function moveMagnifier(event) {
  if (!isZoomUnlocked) return;
  const rect = gameImage.getBoundingClientRect();
  const x = event.clientX - rect.left;
  const y = event.clientY - rect.top;
  magnifierLens.style.left = `${x}px`;
  magnifierLens.style.top = `${y}px`;
  magnifierLens.classList.remove("hidden");
  const lensWidth = magnifierLens.offsetWidth;
  const lensHeight = magnifierLens.offsetHeight;
  magnifierLens.style.backgroundImage = `url("${gameImage.src}")`; // Use current image
  magnifierLens.style.backgroundSize = `${rect.width * zoomFactor}px ${rect.height * zoomFactor}px`; // Scale background image
  magnifierLens.style.backgroundPosition = `${lensWidth / 2 - x * zoomFactor}px ${lensHeight / 2 - y * zoomFactor}px`; // Center magnified area under cursor
}

function hideMagnifier() {
  magnifierLens.classList.add("hidden");
}

// Game mechanics

function unblurImage() {
  const currentBlurLevel = imageBlurLevels[currentImageIndex];
  if (currentBlurLevel >= 3 || score < unblurCost) return;
  imageBlurLevels[currentImageIndex]++;
  score -= unblurCost;
  unblurCost += unblurCostIncrease;
  updateImage();
  updateStatus();
}

function nextImage() {
  const currentGame = games[currentGameIndex];
  if (currentImageIndex >= currentGame.images.length - 1) return;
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
  if (currentImageIndex <= 0) return;
  currentImageIndex--;
  updateImage();
  updateStatus();
}

function unlockZoom() {
  if (isZoomUnlocked || score < zoomCost) return;
  score -= zoomCost;
  isZoomUnlocked = true;
  updateStatus();
}

// Event listeners

unblurBtn.addEventListener("click", unblurImage);
nextImageBtn.addEventListener("click", nextImage);
previousImageBtn.addEventListener("click", previousImage);
unlockZoomBtn.addEventListener("click", unlockZoom);
gameImage.addEventListener("mousemove", moveMagnifier);
gameImage.addEventListener("mouseleave", hideMagnifier);

// Initialization

updateStatus();
updateImage();
