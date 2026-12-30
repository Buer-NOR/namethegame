// Game state

const totalRounds = 20;
const baseUnblurCost = 50;
const unblurCostIncrease = 50;
const baseScore = 10000;
let unblurCost = baseUnblurCost;
let currentRound = 1;
let score = baseScore;
let streak = 0;
let currentGameIndex = 0;
let currentImageIndex = 0;
let guessCount = 0;
let highestUnlockedImageIndex = 0;
let imageBlurLevels = [0, 0, 0];
const baseNextImageCost = 50;
const nextImageCostIncrease = 50;
let nextImageCost = baseNextImageCost;
const zoomCost = 20;
let isZoomUnlocked = false;
const zoomFactor = 3;
const guessCost = 100;
let isRoundOver = false;
const letterCountCost = 200;
const letterCostScale = 1800;
let isLetterCountUnlocked = false;
let revealedLetterIndexes = [];
const reviewCost = 100;
let isReviewUnlocked = false;
const columnUnlockCost = 50;
let unlockedColumns = {
  platforms: false,
  genres: false,
  releaseYear: false,
  perspectives: false,
  developers: false,
  publishers: false,
  franchises: false,
  tags: false,
};
let attempts = [];
let platformMap = {};
let allGameTitles = [];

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
const guessForm = document.querySelector("#guess-form");
const guessInput = document.querySelector("#guess-input");
const guessSuggestions = document.querySelector("#guess-suggestions");
const inputWrapper = document.querySelector(".input-wrapper");
const guessSubmitButton = document.querySelector("#guess-submit-btn");
const guessCostElement = document.querySelector("#guess-cost");
const guessFeedback = document.querySelector("#guess-feedback");
const letterSlotsElement = document.querySelector("#letter-slots");
const hintLetterBtn = document.querySelector("#hint-letter-count-btn");
const hintLetterLabel = document.querySelector("#hint-letter-label");
const hintLetterCostElement = hintLetterBtn.querySelector(".cost");
const reviewTextElement = document.querySelector("#review-text");
const unlockReviewBtn = document.querySelector("#unlock-review-btn");
const reviewCostElement = unlockReviewBtn.querySelector(".cost");
const attemptsList = document.querySelector("#attempts-list");
const colUnlockButtons = document.querySelectorAll(".col-unlock-btn");
const feedbackOverlay = document.querySelector("#feedback-overlay");
const feedbackBadge = document.querySelector("#feedback-badge");
const feedbackTitle = document.querySelector("#feedback-title");
const feedbackSubtitle = document.querySelector("#feedback-subtitle");
const endOverlay = document.querySelector("#end-overlay");
const endTitleElement = document.querySelector("#end-title");
const endMessageElement = document.querySelector("#end-message");
const endScoreWrapper = document.querySelector("#end-score-wrapper");
const finalScoreElement = document.querySelector("#final-score");
const playAgainBtn = document.querySelector("#play-again-btn");
const howToPlayBtn = document.querySelector("#how-to-play-btn");
const howToPlayOverlay = document.querySelector("#how-to-play-overlay");
const closeHowToPlayBtn = document.querySelector("#close-how-to-play-btn");
const gotItBtn = document.querySelector("#got-it-btn");
const buttonToColumn = {
  "unlock-platforms": "platforms",
  "unlock-genres": "genres",
  "unlock-year": "releaseYear",
  "unlock-perspective": "perspectives",
  "unlock-developer": "developers",
  "unlock-publisher": "publishers",
  "unlock-franchise": "franchises",
  "unlock-tags": "tags",
};

// UI functions

function updateStatus() {
  roundElement.textContent = currentRound;
  scoreElement.textContent = score;
  streakElement.textContent = streak;
  updateUnblurButton();
  updateNavigationButtons();
  updateZoomButton();
  updateGuessButton();
  updateLetterSlots();
  updateLetterHintButton();
  updateReviewHint();
  updateColumnButtons();
  updateAttemptsTable();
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

function updateGuessButton() {
  if (guessCount === 0) {
    guessCostElement.textContent = "(free)";
  } else {
    guessCostElement.textContent = `(-${guessCost} pts)`;
  }

  guessSubmitButton.disabled =
    isRoundOver || (guessCount > 0 && score < guessCost);
}

function getHiddenLetterIndexes() {
  const currentGame = games[currentGameIndex];
  const hidden = [];
  for (let i = 0; i < currentGame.title.length; i++) {
    if (currentGame.title[i] !== " " && !revealedLetterIndexes.includes(i)) {
      hidden.push(i);
    }
  }
  return hidden;
}

function getLetterHintCost() {
  if (!isLetterCountUnlocked) return letterCountCost;
  const remaining = getHiddenLetterIndexes().length;
  if (remaining === 0) return 0;
  return Math.round(letterCostScale / remaining / 10) * 10;
}

function updateLetterSlots() {
  if (!isLetterCountUnlocked) {
    letterSlotsElement.textContent = "🔒 Title is hidden";
    return;
  }
  const currentGame = games[currentGameIndex];
  const display = currentGame.title
    .split("")
    .map((char, index) => {
      if (char === " ") return "  ";
      if (revealedLetterIndexes.includes(index)) return char;
      return "_";
    })
    .join(" ");
  letterSlotsElement.textContent = display;
}

function updateLetterHintButton() {
  const remaining = getHiddenLetterIndexes().length;
  const cost = getLetterHintCost();
  hintLetterLabel.textContent = isLetterCountUnlocked
    ? "Reveal letter"
    : "Unlock letter count";
  hintLetterCostElement.textContent = `(-${cost} pts)`;
  hintLetterCostElement.hidden = isLetterCountUnlocked && remaining === 0;
  hintLetterBtn.disabled =
    isRoundOver || (isLetterCountUnlocked && remaining === 0) || score < cost;
}

function updateReviewHint() {
  if (isReviewUnlocked) {
    reviewTextElement.textContent = games[currentGameIndex].review;
  } else {
    reviewTextElement.textContent = "🔒 Review is hidden";
  }
  reviewCostElement.textContent = `(-${reviewCost} pts)`;
  reviewCostElement.hidden = isReviewUnlocked;
  unlockReviewBtn.disabled =
    isRoundOver || isReviewUnlocked || score < reviewCost;
}

function updateColumnButtons() {
  colUnlockButtons.forEach((btn) => {
    const columnKey = buttonToColumn[btn.id];
    const isUnlocked = unlockedColumns[columnKey];
    const costElement = btn.querySelector(".cost");
    costElement.textContent = `(-${columnUnlockCost} pts)`;
    costElement.hidden = isUnlocked;
    btn.disabled = isRoundOver || isUnlocked || score < columnUnlockCost;
  });
}

function getMatchClass(guessVal, targetVal) {
  if (Array.isArray(guessVal) && Array.isArray(targetVal)) {
    const matches = guessVal.filter((item) => targetVal.includes(item));
    if (
      matches.length === targetVal.length &&
      guessVal.length === targetVal.length
    ) {
      return "match";
    } else if (matches.length > 0) {
      return "partial";
    } else {
      return "miss";
    }
  }
  if (guessVal === targetVal) {
    return "match";
  } else {
    return "miss";
  }
}

function updateAttemptsTable() {
  attemptsList.replaceChildren();
  const columns = [
    { key: "platforms", label: "Platforms" },
    { key: "genres", label: "Genres" },
    { key: "releaseYear", label: "Release year" },
    { key: "perspectives", label: "Perspective" },
    { key: "developers", label: "Developer" },
    { key: "publishers", label: "Publisher" },
    { key: "franchises", label: "Franchise" },
    { key: "tags", label: "Tags" },
  ];
  attempts.forEach((attempt) => {
    const row = document.createElement("tr");
    const gameCell = document.createElement("td");
    gameCell.textContent = attempt.name;
    row.append(gameCell);
    const currentGame = games[currentGameIndex];
    columns.forEach((col) => {
      const cell = document.createElement("td");
      cell.dataset.label = col.label;
      if (unlockedColumns[col.key]) {
        const guessValue = attempt.data ? attempt.data[col.key] : null;
        const targetValue = currentGame[col.key];
        cell.textContent = Array.isArray(guessValue)
          ? guessValue.join(", ")
          : (guessValue ?? "—");
        if (
          col.key === "releaseYear" &&
          guessValue !== null &&
          targetValue !== null
        ) {
          if (guessValue < targetValue) {
            cell.textContent = guessValue + " ↑";
          } else if (guessValue > targetValue) {
            cell.textContent = guessValue + " ↓";
          }
        }
        if (guessValue !== null && targetValue !== null) {
          const matchClass = getMatchClass(guessValue, targetValue);
          cell.classList.add(matchClass);
        }
      } else {
        const lockBtn = document.createElement("button");
        lockBtn.type = "button";
        lockBtn.className = "cell-unlock-btn";
        lockBtn.textContent = "🔒";
        lockBtn.disabled = isRoundOver || score < columnUnlockCost;
        lockBtn.addEventListener("click", () => {
          if (
            isRoundOver ||
            unlockedColumns[col.key] ||
            score < columnUnlockCost
          ) {
            return;
          }
          score -= columnUnlockCost;
          unlockedColumns[col.key] = true;
          updateStatus();
          checkGameOver();
        });
        cell.append(lockBtn);
      }
      row.append(cell);
    });
    attemptsList.append(row);
  });
}

function showSuggestions(matches) {
  guessSuggestions.replaceChildren();
  if (matches.length === 0) {
    guessSuggestions.classList.add("hidden");
    return;
  }
  matches.forEach((game) => {
    const li = document.createElement("li");
    li.textContent = game.title;
    li.addEventListener("click", () => {
      guessInput.value = game.title;
      guessSuggestions.classList.add("hidden");
    });
    guessSuggestions.append(li);
  });
  guessSuggestions.classList.remove("hidden");
}

function showFeedbackOverlay(type, title, subtitle) {
  feedbackBadge.classList.remove("correct", "wrong");
  feedbackBadge.classList.add(type);
  feedbackTitle.textContent = title;
  feedbackSubtitle.textContent = subtitle;
  feedbackOverlay.classList.remove("hidden");
}

function showEndScreen(title, message, showScore = true) {
  feedbackOverlay.classList.add("hidden");
  endTitleElement.textContent = title;
  endMessageElement.textContent = message;
  finalScoreElement.textContent = score;
  endScoreWrapper.classList.toggle("hidden", !showScore);
  endOverlay.classList.remove("hidden");
}

function openHowToPlay() {
  howToPlayOverlay.classList.remove("hidden");
}

function closeHowToPlay() {
  howToPlayOverlay.classList.add("hidden");
}

// Game mechanics

function checkGameOver() {
  if (isRoundOver) {
    return;
  }
  if (guessCount > 0 && score < guessCost) {
    isRoundOver = true;
    showEndScreen(
      "Game over!",
      "You don't have enough points to make another guess.",
      false,
    );
  }
}

function unblurImage() {
  const currentBlurLevel = imageBlurLevels[currentImageIndex];
  if (currentBlurLevel >= 3 || score < unblurCost) return;
  imageBlurLevels[currentImageIndex]++;
  score -= unblurCost;
  unblurCost += unblurCostIncrease;
  updateImage();
  updateStatus();
  checkGameOver();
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
  checkGameOver();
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
  checkGameOver();
}

async function handleGuess(event) {
  event.preventDefault();
  if (isRoundOver) return;
  const rawGuess = guessInput.value.trim().toLowerCase();
  if (!rawGuess) return;
  if (guessCount > 0 && score < guessCost) {
    return;
  }
  const currentGame = games[currentGameIndex];
  const isTitleMatch = rawGuess === currentGame.title.toLowerCase();
  if (isTitleMatch) {
    if (guessCount > 0) score -= guessCost;
    guessCount++;
    streak++;
    guessFeedback.textContent = "Correct!";
    showFeedbackOverlay("correct", "CORRECT!", currentGame.title);
    isRoundOver = true;
    setTimeout(nextRound, 2000);
  } else {
    const alreadyGuessed = attempts.some(
      (attempt) => attempt.name.toLowerCase() === rawGuess,
    );
    if (alreadyGuessed) {
      guessFeedback.textContent = "You already guessed that game!";
      guessSuggestions.classList.add("hidden");
      guessInput.value = "";
      return;
    }
    guessSubmitButton.disabled = true;
    const guessedGameData = await fetchGameByName(guessInput.value);
    if (!guessedGameData) {
      guessFeedback.textContent =
        "Game not found in database. Try another title!";
      guessSuggestions.classList.add("hidden");
      guessSubmitButton.disabled = false;
      return;
    }
    if (guessCount > 0) {
      score -= guessCost;
    }
    guessCount++;
    streak = 0;
    guessFeedback.textContent = "Wrong guess!";
    showFeedbackOverlay("wrong", "WRONG!", guessedGameData.title);
    setTimeout(() => {
      feedbackOverlay.classList.add("hidden");
    }, 3000);
    attempts.push({
      name: guessedGameData.title,
      data: guessedGameData,
    });
  }
  guessInput.value = "";
  guessSuggestions.classList.add("hidden");
  updateStatus();
  checkGameOver();
}

async function nextRound() {
  if (currentGameIndex >= games.length - 1) {
    showEndScreen("All games completed!", "You guessed every game.");
    return;
  }
  for (const key in unlockedColumns) {
    unlockedColumns[key] = false;
  }
  attempts = [];
  isReviewUnlocked = false;
  isLetterCountUnlocked = false;
  revealedLetterIndexes = [];
  isRoundOver = false;
  currentRound++;
  currentGameIndex++;
  currentImageIndex = 0;
  highestUnlockedImageIndex = 0;
  imageBlurLevels = [0, 0, 0];
  guessCount = 0;
  unblurCost = baseUnblurCost;
  nextImageCost = baseNextImageCost;
  isZoomUnlocked = false;
  guessFeedback.textContent = "";
  feedbackOverlay.classList.add("hidden");
  updateImage();
  await loadCurrentGameData();
  updateStatus();
}

async function restartGame() {
  for (const key in unlockedColumns) {
    unlockedColumns[key] = false;
  }
  attempts = [];
  isReviewUnlocked = false;
  isLetterCountUnlocked = false;
  revealedLetterIndexes = [];
  isRoundOver = false;
  currentRound = 1;
  score = baseScore;
  streak = 0;
  currentGameIndex = 0;
  currentImageIndex = 0;
  highestUnlockedImageIndex = 0;
  imageBlurLevels = [0, 0, 0];
  guessCount = 0;
  unblurCost = baseUnblurCost;
  nextImageCost = baseNextImageCost;
  isZoomUnlocked = false;
  guessFeedback.textContent = "";
  endOverlay.classList.add("hidden");
  updateImage();
  await loadCurrentGameData();
  updateStatus();
}

function handleLetterHint() {
  if (isRoundOver) return;
  const cost = getLetterHintCost();
  if (score < cost) return;
  if (!isLetterCountUnlocked) {
    isLetterCountUnlocked = true;
    score -= cost;
    updateStatus();
    checkGameOver();
    return;
  }
  const hiddenIndexes = getHiddenLetterIndexes();
  if (hiddenIndexes.length === 0) return;
  const randomIndex = Math.floor(Math.random() * hiddenIndexes.length);
  const letterIndex = hiddenIndexes[randomIndex];
  revealedLetterIndexes.push(letterIndex);
  score -= cost;
  updateStatus();
  checkGameOver();
}

function unlockReview() {
  if (isRoundOver || isReviewUnlocked || score < reviewCost) return;
  score -= reviewCost;
  isReviewUnlocked = true;
  updateStatus();
  checkGameOver();
}

function unlockColumn(event) {
  const btn = event.currentTarget;
  const columnKey = buttonToColumn[btn.id];
  if (
    !columnKey ||
    isRoundOver ||
    unlockedColumns[columnKey] ||
    score < columnUnlockCost
  )
    return;
  score -= columnUnlockCost;
  unlockedColumns[columnKey] = true;
  updateStatus();
  checkGameOver();
}

async function loadPlatforms() {
  const res = await fetch(
    "https://app.lizardbyte.dev/GameDB/platforms/all.json",
  );
  if (!res.ok) return;
  const data = await res.json();
  Object.entries(data).forEach(([id, platform]) => {
    platformMap[id] = platform.abbreviation || platform.name;
  });
}

async function loadGameTitles() {
  const res = await fetch("https://app.lizardbyte.dev/GameDB/game-titles.json");
  if (!res.ok) {
    return;
  }
  const data = await res.json();
  const uniqueTitles = new Set();
  Object.values(data).forEach((entry) => {
    const title = typeof entry === "string" ? entry : entry.name;
    uniqueTitles.add(title);
  });
  allGameTitles = Array.from(uniqueTitles, (title) => ({ title }));
}

async function fetchGameByName(gameName) {
  const cleanName = gameName.trim().toLowerCase();
  const bucketKey = cleanName.replace(/[^a-z0-9]/g, "").slice(0, 2);
  if (!bucketKey) return null;
  const bucketRes = await fetch(
    `https://app.lizardbyte.dev/GameDB/buckets/${bucketKey}.json`,
  );
  if (!bucketRes.ok) return null;
  const bucketData = await bucketRes.json();
  const match = Object.entries(bucketData).find(
    ([id, game]) => game.name.toLowerCase() === cleanName,
  );
  if (!match) return null;
  const [id] = match;
  const gameRes = await fetch(
    `https://app.lizardbyte.dev/GameDB/games/${id}.json`,
  );
  if (!gameRes.ok) return null;
  const raw = await gameRes.json();
  const years = (raw.release_dates || []).map((d) => d.y).filter(Boolean);
  const developers = (raw.involved_companies || [])
    .filter((c) => c.developer)
    .map((c) => c.company.name);
  const publishers = (raw.involved_companies || [])
    .filter((c) => !c.developer)
    .map((c) => c.company.name);
  return {
    title: raw.name,
    platforms: (raw.platforms || []).map(
      (pid) => platformMap[pid] || `ID:${pid}`,
    ),
    genres: (raw.genres || []).map((g) => g.name),
    releaseYear: years.length > 0 ? Math.min(...years) : null,
    perspectives: (raw.player_perspectives || []).map((p) => p.name),
    developers: developers,
    publishers: publishers.length > 0 ? publishers : developers,
    franchises: (raw.franchises || []).map((f) => f.name),
    tags: (raw.themes || []).map((t) => t.name),
  };
}

async function loadCurrentGameData() {
  const currentGame = games[currentGameIndex];
  if (currentGame.isLoadedFromApi) {
    return;
  }
  const apiData = await fetchGameByName(currentGame.title);
  if (!apiData) {
    return;
  }
  Object.assign(currentGame, apiData);
  currentGame.isLoadedFromApi = true;
}

// Event listeners

howToPlayBtn.addEventListener("click", openHowToPlay);
closeHowToPlayBtn.addEventListener("click", closeHowToPlay);
gotItBtn.addEventListener("click", closeHowToPlay);
howToPlayOverlay.addEventListener("click", (event) => {
  if (event.target === howToPlayOverlay) {
    closeHowToPlay();
  }
});
document.addEventListener("keydown", (event) => {
  if (
    event.key === "Escape" &&
    !howToPlayOverlay.classList.contains("hidden")
  ) {
    closeHowToPlay();
  }
});
playAgainBtn.addEventListener("click", restartGame);
unblurBtn.addEventListener("click", unblurImage);
nextImageBtn.addEventListener("click", nextImage);
previousImageBtn.addEventListener("click", previousImage);
unlockZoomBtn.addEventListener("click", unlockZoom);
gameImage.addEventListener("mousemove", moveMagnifier);
gameImage.addEventListener("mouseleave", hideMagnifier);
guessForm.addEventListener("submit", handleGuess);
hintLetterBtn.addEventListener("click", handleLetterHint);
unlockReviewBtn.addEventListener("click", unlockReview);
colUnlockButtons.forEach((btn) => {
  btn.addEventListener("click", unlockColumn);
});
guessInput.addEventListener("input", () => {
  const query = guessInput.value.trim().toLowerCase();
  if (query.length < 2) {
    showSuggestions([]);
    return;
  }
  const matches = allGameTitles
    .filter((game) => game.title.toLowerCase().includes(query))
    .sort((a, b) => {
      const aTitle = a.title.toLowerCase();
      const bTitle = b.title.toLowerCase();
      if (aTitle === query) {
        return -1;
      }
      if (bTitle === query) {
        return 1;
      }
      const aStarts = aTitle.startsWith(query);
      const bStarts = bTitle.startsWith(query);
      if (aStarts && !bStarts) {
        return -1;
      } else if (!aStarts && bStarts) {
        return 1;
      }
      return aTitle.length - bTitle.length;
    })
    .slice(0, 8);
  showSuggestions(matches);
});
document.addEventListener("click", (event) => {
  if (!inputWrapper.contains(event.target)) {
    guessSuggestions.classList.add("hidden");
  }
});

// Initialization

async function initGame() {
  updateImage();
  updateStatus();
  await loadPlatforms();
  await loadCurrentGameData();
  updateStatus();
  loadGameTitles();
}

initGame();
