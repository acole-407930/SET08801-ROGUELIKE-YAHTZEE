const diceTray = document.getElementById("diceTray");
const rollDice_Button = document.getElementById("rolldice");
const scoreDice_Button = document.getElementById("score-dice");

const roundText = document.getElementById("round");
const scoreText = document.getElementById("score");
const goalText = document.getElementById("goal");
const rollsLeftText = document.getElementById("rolls-left");
const comboText = document.getElementById("comboText");

let dice = [1, 1, 1, 1, 1];
let lockedDice = [false, false, false, false, false];

let round = 1;
let score = 0;
let canScore = false;
let goal = 100;
let rollsLeft = 10;

function renderDice() {
  diceTray.innerHTML = "";

  dice.forEach((value, index) => {
    const die = document.createElement("div");
    die.className = "die";

    if (lockedDice[index]) {
      die.classList.add("locked");
    }

    die.textContent = value;

    die.addEventListener("click", () => {
      if (isShopOpen) return;

      lockedDice[index] = !lockedDice[index];
      renderDice();
    });

    diceTray.appendChild(die);
  });
}

function randomDice() {
  return dice.map(() => Math.floor(Math.random() * 6) + 1);
}

function rollDice() {
  if (isShopOpen || rollsLeft <= 0) return;

  dice = dice.map((value, index) => {
    if (lockedDice[index]) {
      return value;
    }

    return Math.floor(Math.random() * 6) + 1;
  });

  rollsLeft--;
  canScore = true;

  if (rollsLeft === 0 && score < goal) {
    updateUI();
    renderDice();

    setTimeout(() => {
      endGame();
    }, 600);

    return;
  }

  updateUI();
  renderDice();
}

function checkCombo() {
  const counts = {};

  dice.forEach(value => {
    counts[value] = (counts[value] || 0) + 1;
  });

  const values = Object.values(counts).sort((a, b) => b - a);

  if (values[0] === 5) return { name: "Yahtzee", points: 50 };
  if (values[0] === 4) return { name: "Four of a Kind", points: 40 };
  if (values[0] === 3 && values[1] === 2) return { name: "Full House", points: 35 };
  if (values[0] === 3) return { name: "Three of a Kind", points: 25 };

  return { name: "Chance", points: dice.reduce((a, b) => a + b, 0) };
}

function scoreRoll() {
  if (isShopOpen || !canScore) return;

  const combo = checkCombo();

  let finalPoints = combo.points;

  activeCandies.forEach(candy => {
    finalPoints = candy.apply(combo.name, finalPoints);
  });

  score += finalPoints;
  canScore = false;

  lockedDice = [false, false, false, false, false];
  renderDice();

  comboText.textContent = `${combo.name}! +${finalPoints} points`;

  if (score >= goal) {
    openShop();
    updateUI();
    return;
  }

  updateUI();
}

function nextRound() {
  isShopOpen = false;

  round++;
  goal += 75;

  dice = randomDice();
  lockedDice = [false, false, false, false, false];

  rollsLeft = activeCandies.some(candy => candy.name === "Lollipop") ? 11 : 10;

  shop.classList.add("hidden");
  comboText.textContent = "Next round begins.";

  updateUI();
  renderDice();
}

function updateUI() {
  roundText.textContent = round;
  scoreText.textContent = score;
  goalText.textContent = goal;
  rollsLeftText.textContent = rollsLeft;
}

function startNewGame() {
  dice = dice.map(() => Math.floor(Math.random() * 6) + 1);
  lockedDice = [false, false, false, false, false];
  canScore = true;

  round = 1;
  score = 0;
  goal = 100;
  rollsLeft = 10;
  activeCandies = [];
  isShopOpen = false;

  comboText.textContent = "Choose what to keep, then roll.";

  shop.classList.add("hidden");
  show_candies();
  updateUI();
  renderDice();
}

function endGame() {
  final_score.textContent = score;
  save_score(score);

  gameScreen.classList.add("hidden");
  gameOverScreen.classList.remove("hidden");
}

rollDice_Button.addEventListener("click", rollDice);
scoreDice_Button.addEventListener("click", scoreRoll);

renderDice();
updateUI();