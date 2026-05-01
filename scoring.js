const Leaderboard_List = document.getElementById("leaderboard-list");

function save_score(final_score) {
  let scores = JSON.parse(localStorage.getItem("Yahtzee-Scores")) || [];

  scores.push(final_score);
  scores.sort((a, b) => b - a);
  scores = scores.slice(0, 5);

  localStorage.setItem("Yahtzee-Scores", JSON.stringify(scores));
}

function leaderboard_display() {
  const scores = JSON.parse(localStorage.getItem("Yahtzee-Scores")) || [];

  Leaderboard_List.innerHTML = "";

  if (scores.length === 0) {
    Leaderboard_List.innerHTML = "<li>No scores yet.</li>";
    return;
  }

  scores.forEach(score => {
    const item = document.createElement("li");
    item.textContent = score;
    Leaderboard_List.appendChild(item);
  });
}