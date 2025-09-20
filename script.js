const gameBoard = document.getElementById("gameBoard");
const restartBtn = document.getElementById("restart");

const emojis = ["🍎","🍌","🍇","🍉","🍒","🍍","🥝","🍑"];
let cards = [...emojis, ...emojis]; // Duplicate for pairs
let flippedCards = [];
let matchedCards = [];

// Shuffle function (Fisher-Yates)
function shuffle(array) {
  for (let i = array.length - 1; i > 0; i--) {
    let j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
}

// Generate board
function createBoard() {
  gameBoard.innerHTML = "";
  shuffle(cards);
  cards.forEach((emoji, index) => {
    const card = document.createElement("div");
    card.classList.add("card");
    card.dataset.emoji = emoji;
    card.innerHTML = `
      <div class="card-inner">
        <div class="card-front">?</div>
        <div class="card-back">${emoji}</div>
      </div>
    `;
    card.addEventListener("click", flipCard);
    gameBoard.appendChild(card);
  });
}

// Flip card logic
function flipCard() {
  if (flippedCards.length >= 2 || this.classList.contains("flipped")) return;

  this.classList.add("flipped");
  flippedCards.push(this);

  if (flippedCards.length === 2) {
    checkMatch();
  }
}

// Check for match
function checkMatch() {
  const [card1, card2] = flippedCards;
  if (card1.dataset.emoji === card2.dataset.emoji) {
    matchedCards.push(card1, card2);
    flippedCards = [];
  } else {
    setTimeout(() => {
      card1.classList.remove("flipped");
      card2.classList.remove("flipped");
      flippedCards = [];
    }, 1000);
  }
}

// Restart game
restartBtn.addEventListener("click", () => {
  flippedCards = [];
  matchedCards = [];
  createBoard();
});

// Initialize
createBoard();
