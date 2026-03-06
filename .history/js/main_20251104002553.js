"use strict"; // ✅ per lecture 21

$(document).ready(function () {
  console.log("Football Tribune initialized ✅");

  // ✅ Lazy load images using Intersection Observer
  const images = $("img.lazy");
  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        $(entry.target).attr("src", $(entry.target).data("src"));
        obs.unobserve(entry.target);
      }
    });
  });
  images.each(function () {
    observer.observe(this);
  });

  // ✅ Load Premier League data dynamically
  if (window.location.pathname.includes("premier-league.html")) {
    $.getJSON("../data/premierleague.json")
      .done(function (data) {
        const standingsHTML = data.standings
          .map(
            (team) => `
            <tr>
              <td>${team.position}</td>
              <td class="team-link" data-team="${team.team}">${team.team}</td>
              <td>${team.played}</td>
              <td>${team.wins}</td>
              <td>${team.draws}</td>
              <td>${team.losses}</td>
              <td>${team.gd}</td>
              <td><strong>${team.points}</strong></td>
            </tr>`
          )
          .join("");
        $("#standings-table tbody").html(standingsHTML);

        const fixturesHTML = data.fixtures
          .map(
            (match) => `
            <li>
              <span><strong>${match.home}</strong> vs <strong>${match.away}</strong></span>
              <em>${match.date}</em>
            </li>`
          )
          .join("");
        $("#fixture-list").html(fixturesHTML);
      })
      .fail(function () {
        $("#standings-table tbody").html(
          "<tr><td colspan='8'>Failed to load data.</td></tr>"
        );
      });
  }

  // ✅ Event Delegation Example (Lecture 21)
  $("#fixture-list").on("click", "li", function () {
    $(this).css("background", "#e0f0ff").css("cursor", "pointer").append(" 🔔");
  });
});
