const shop = document.getElementById("shop");
const shopOptions = document.getElementById("shopOptions");
const candies_list = document.getElementById("modifier-list");

let isShopOpen = false;
let activeCandies = [];

const candies = [
  {
    name: "Peppermint",
    description: "Full House scores 1.5x points.",
    apply(combo, points) {
      if (combo === "Full House") {
        return Math.floor(points * 1.5);
      }

      return points;
    }
  },

  {
    name: "Lollipop",
    description: "+1 roll each round.",
    apply(combo, points) {
      return points;
    }
  },

  {
    name: "Lucky Six",
    description: "Each 6 adds +5 extra points.",
    apply(combo, points) {
      const sixes = dice.filter(value => value === 6).length;
      return points + sixes * 5;
    }
  }

  ,
{
  name: "Jawbreaker",
  description: "Four of a Kind scores double.",
  apply(combo, points) {
    if (combo === "Four of a Kind") {
      return points * 2;
    }

    return points;
  }
},

{
  name: "Chocolate Bar",
  description: "Three of a Kind gets +15 points.",
  apply(combo, points) {
    if (combo === "Three of a Kind") {
      return points + 15;
    }

    return points;
  }
},

{
  name: "Gummy Worm",
  description: "Chance gets +10 points.",
  apply(combo, points) {
    if (combo === "Chance") {
      return points + 10;
    }

    return points;
  }
},

{
  name: "Sour Belt",
  description: "Yahtzee gets +40 points.",
  apply(combo, points) {
    if (combo === "Yahtzee") {
      return points + 40;
    }

    return points;
  }
},

{
  name: "Caramel",
  description: "Every 1 rolled adds +4 points.",
  apply(combo, points) {
    const ones = dice.filter(value => value === 1).length;
    return points + ones * 4;
  }
},

{
  name: "Bubblegum",
  description: "Full House gets +20 points.",
  apply(combo, points) {
    if (combo === "Full House") {
      return points + 20;
    }

    return points;
  }
}

];

function openShop() {
  isShopOpen = true;
  canScore = false;

  lockedDice = [false, false, false, false, false];

  renderDice();

  shop.classList.remove("hidden");
  shopOptions.innerHTML = "";

  const options = getRandomCandies(3);

  options.forEach(candy => {
    const card = document.createElement("div");
    card.className = "modifier-card";

    card.innerHTML = `
      <h3>${candy.name}</h3>
      <p>${candy.description}</p>
    `;

    card.addEventListener("click", () => {
      activeCandies.push(candy);
      show_candies();
      nextRound();
    });

    shopOptions.appendChild(card);
  });
}

function getRandomCandies(amount) {
  const shuffled = [...candies].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, amount);
}

function show_candies() {
  candies_list.innerHTML = "";

  activeCandies.forEach(candy => {
    const item = document.createElement("li");
    item.textContent = `${candy.name} - ${candy.description}`;
    candies_list.appendChild(item);
  });
}