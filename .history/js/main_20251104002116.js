$(document).ready(function () {
  console.log("Football Tribune loaded ✅");

  // Premier League dynamic loading
  if (window.location.pathname.includes("premier-league.html")) {
    $.getJSON("../data/premierleague.json", function (data) {
      // Populate standings
      const standings = data.standings.map(
        (team) => `
        <tr>
          <td>${team.position}</td>
          <td>${team.team}</td>
          <td>${team.played}</td>
          <td>${team.wins}</td>
          <td>${team.draws}</td>
          <td>${team.losses}</td>
          <td>${team.gd}</td>
          <td><strong>${team.points}</strong></td>
        </tr>
      `
      );
      $("#standings-table tbody").html(standings.join(""));

      // Populate fixtures
      const fixtures = data.fixtures.map(
        (match) => `
        <li><strong>${match.home}</strong> vs <strong>${match.away}</strong> — <em>${match.date}</em></li>
      `
      );
      $("#fixture-list").html(fixtures.join(""));
    }).fail(function () {
      console.error("Failed to load Premier League data.");
      $("#standings-table tbody").html(
        "<tr><td colspan='8'>Error loading data.</td></tr>"
      );
      $("#fixture-list").html("<li>Error loading fixtures.</li>");
    });
  }
});
