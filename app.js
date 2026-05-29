async function getScores() {
  const scoresDiv = document.getElementById("scores");

  try {
    const response = await fetch(
      "https://site.api.espn.com/apis/site/v2/sports/basketball/nba/scoreboard"
    );

    const data = await response.json();

    scoresDiv.innerHTML = "";

    data.events.forEach(game => {

      const home = game.competitions[0].competitors[0];
      const away = game.competitions[0].competitors[1];

      const div = document.createElement("div");

      div.className = "game";

      div.innerHTML = `
  <div class="teams">

    <div class="team">
      <img src="${away.team.logo}" width="60">
      <h3>${away.team.displayName}</h3>
      <h1>${away.score}</h1>
    </div>

    <div class="vs">
      VS
    </div>

    <div class="team">
      <img src="${home.team.logo}" width="60">
      <h3>${home.team.displayName}</h3>
      <h1>${home.score}</h1>
    </div>

  </div>

  <p>Status: ${game.status.type.description}</p>

  <p>Quarter: ${game.status.period}</p>

  <p>Clock: ${game.status.displayClock}</p>
`;

      scoresDiv.appendChild(div);
    });

  } catch (error) {
    scoresDiv.innerHTML = "<h2>Failed to load NBA scores</h2>";
    console.log(error);
  }
}

getScores();

setInterval(getScores, 5000);