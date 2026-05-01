// Main menu - Game screen - Game over & Modal - Music functionality
const openHowTo1 = document.getElementById("openHowTo1");
const openHowTo2 = document.getElementById("openHowTo2");
const openLeaderbrd = document.getElementById("openLeaderbrd");
const openSettings1 = document.getElementById("openSettings1");
const openSettings2 = document.getElementById("openSettings2");
const rage_quit = document.getElementById("rage-quit");

const how_to_modal = document.getElementById("how-to-modal");
const settings_modal = document.getElementById("settings-modal");
const leaderboard_modal = document.getElementById("leaderboard-modal");

const menuScreen = document.getElementById("menuScreen");
const gameScreen = document.getElementById("gameScreen");
const startgame = document.getElementById("startgame");

const gameOverScreen = document.getElementById("gameOverScreen");
const final_score = document.getElementById("final_score");
const mainMenuBtn = document.getElementById("mainMenuBtn");

const game_music = document.getElementById("game-music");
const muteToggle = document.getElementById("muteToggle");

startgame.addEventListener("click", () => {
  startNewGame();

  game_music.volume = 0.3;
  game_music.play();

  menuScreen.classList.add("hidden");
  gameOverScreen.classList.add("hidden");
  gameScreen.classList.remove("hidden");
});

mainMenuBtn.addEventListener("click", () => {
  gameOverScreen.classList.add("hidden");
  menuScreen.classList.remove("hidden");
});

openHowTo1.addEventListener("click", () => {
  how_to_modal.classList.remove("hidden");
});

openHowTo2.addEventListener("click", () => {
  how_to_modal.classList.remove("hidden");
});

openSettings1.addEventListener("click", () => {
  settings_modal.classList.remove("hidden");
});

openSettings2.addEventListener("click", () => {
  settings_modal.classList.remove("hidden");
});

openLeaderbrd.addEventListener("click", () => {
  leaderboard_display();
  leaderboard_modal.classList.remove("hidden");
});

rage_quit.addEventListener("click", () => {
  gameScreen.classList.add("hidden");
  menuScreen.classList.remove("hidden");
});

document.querySelectorAll(".close-modal").forEach(button => {
  button.addEventListener("click", () => {
    how_to_modal.classList.add("hidden");
    settings_modal.classList.add("hidden");
    leaderboard_modal.classList.add("hidden");
  });
});

muteToggle.addEventListener("change", () => {
  game_music.muted = muteToggle.checked;
});