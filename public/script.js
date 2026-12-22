const data = [
  {
    id: 1,
    name: "apple",
    src: "images/apple.png",
  },
  {
    id: 2,
    name: "dog",
    src: "images/dog.png",
  },
  {
    id: 3,
    name: "car",
    src: "images/car.png",
  },
  {
    id: 4,
    name: "banana",
    src: "images/banana.png",
  },
  {
    id: 5,
    name: "football",
    src: "images/football.png",
  },
  {
    id: 6,
    name: "cat",
    src: "images/cat.png",
  },
  {
    id: 7,
    name: "sunflower",
    src: "images/sunflower.png",
  },
  {
    id: 8,
    name: "butterfly",
    src: "images/butterfly.png",
  },
];

const cardWrap = document.querySelector(".card-wrap");
const counterText = document.querySelector(".counter");
const timerText = document.querySelector(".timer");

let firstCard = null;
let secondCard = null;
let reveals = 0;
let seconds = 0;

// every card should appear twice
const allCards = data.concat(data);

// shuffle cards
allCards.sort(() => Math.random() - 0.5);

// create cards on the page
allCards.forEach((item) => {
  const card = document.createElement("div");
  card.classList.add("card");
  card.dataset.cardId = item.id;

  card.innerHTML = `
    <div class="card-inner">
      <div class="card-back"></div>
      <div class="card-front"><img src="${item.src}" alt="${item.name}" /></div>
    </div>
  `;

  card.addEventListener("click", () => {
    openCard(card);
  });

  cardWrap.append(card);
});

function openCard(card) {
  // do nothing if the card is open or two cards are already open
  if (card.classList.contains("flipped") || secondCard !== null) {
    return;
  }

  card.classList.add("flipped");
  countReveal();

  if (firstCard === null) {
    firstCard = card;
  } else {
    secondCard = card;
    checkCards();
  }
}

function countReveal() {
  reveals = reveals + 1;
  counterText.textContent = reveals;

  // the first reveal starts the timer
  if (reveals === 1) {
    setInterval(addSecond, 1000);
  }
}

function addSecond() {
  seconds = seconds + 1;
  timerText.textContent = seconds;
}

function checkCards() {
  if (firstCard.dataset.cardId === secondCard.dataset.cardId) {
    clearCards();
  } else {
    setTimeout(closeCards, 2000);
  }
}

function closeCards() {
  firstCard.classList.remove("flipped");
  secondCard.classList.remove("flipped");
  clearCards();
}

function clearCards() {
  firstCard = null;
  secondCard = null;
}
