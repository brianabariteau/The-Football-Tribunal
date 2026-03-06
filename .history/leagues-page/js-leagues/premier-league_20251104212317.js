"use strict";

// ! Header
const logo = $("<h1>").addClass("logo");
const logoLink = $("<a>")
  .attr("href", "../../main-page/index.html")
  .append(
    $("<img>")
      .attr("src", "../../assets/Vintage Soccer Tribune Emblem.png")
      .attr("alt", "The Football Tribunal")
      .addClass("logo-img")
  );

const logoText = $("<span>").text("The Football Tribunal");

$(logo).append(logoLink, logoText);

const navHeader = $("<nav>");
const navList = $("<ul>").addClass("nav-links");

const navItems = [
  { text: "Home", href: "../../main-page/index.html", active: true },
  { text: "Leagues", href: "../leagues.html" },
  { text: "News", href: "../../news-page/news.html" },
  { text: "Info", href: "../../info-page/info.html" },
  { text: "Shop", href: "../../shop-page/shop.html" },
];

navItems.forEach((item) => {
  const list = $("<li>");

  if (item.active) {
    list.addClass("active");
  }

  const link = $("<a>").attr("href", item.href).text(item.text);

  $(list).append(link);
  $(navList).append(list);
});

$(navHeader).append(navList);
$("header").append(logo, navHeader);

// ! Main portion
const middle = $("<main>").addClass("page-content");

// * Title Section
const titleSection = $("<section>").addClass("league-header");
const titleImg = $("<img>")
  .attr("src", "../../assets/Premier_League_Logo.png")
  .attr("alt", "Premier League Logo")
  .addClass("league-logo lazy");

const title = $("<div>")
  .append($("<h2>").text("Premier League"))
  .append(
    $("<p>").text(
      "The top tier of English football — home to world-class clubs, fierce rivalries, and unforgettable drama."
    )
  );

$(titleSection).append(titleImg, title);

// ===============================
// * TEAM GRID SECTION
// ===============================
const teamGridSection = $("<section>").addClass("team-grid");
teamGridSection.append($("<h3>").text("Premier League Teams"));

const teamGridContainer = $("<div>").addClass("team-grid-container");
teamGridContainer.append($("<p>").text("Loading teams..."));

teamGridSection.append(teamGridContainer);

// * League Table
const tableSection = $("<section>")
  .addClass("league-table")
  .append($("<h3>").text("Current Standings"));

const table = $("<table>")
  .attr("id", "standings-table")
  .addClass("standings-table");
const thead = $("<thead>");
const headRow = $("<tr>");

const headingItems = [
  "#",
  "Team",
  "Played",
  "W",
  "D",
  "L",
  "GF",
  "GA",
  "GD",
  "Pts",
];

headingItems.forEach((itemText) => {
  $(headRow).append($("<th>").text(itemText));
});

$(thead).append(headRow);

const tbody = $("<tbody>").append(
  $("<tr>").append($("<td>").attr("colspan", 8).text("Loading table..."))
);

$(table).append(thead, tbody);
$(tableSection).append(table);

// * Upcoming Fixtures
const fixturesSection = $("<section>")
  .addClass("league-fixtures")
  .append($("<h3>").text("Upcoming Fixtures"));

const fixturesList = $("<ul>")
  .attr("id", "fixture-list")
  .append($("<li>").text("Loading fixtures..."));
$(fixturesSection).append(fixturesList);

const viewAllFixtures = $("<a>")
  .attr("href", "../fixtures-page/all-fixtures.html") // adjust path as needed
  .addClass("view-all-link")
  .text("View All Fixtures →");

$(".league-fixtures").append(viewAllFixtures);

// ===============================
// GETTING DATA
// ===============================
$.getJSON("../data/premierleague.json")
  .done(function (data) {
    // TEAMS
    data.teams.sort((a, b) =>
      a.name.toLowerCase().localeCompare(b.name.toLowerCase())
    );

    if (data.teams && data.teams.length) {
      const teamCards = data.teams.map((team) => {
        const link = $("<a>")
          .attr("href", team.link || "#")
          .addClass("team-card")
          .append(
            $("<img>")
              .attr("src", team.logo)
              .attr("alt", team.name + " logo")
              .addClass("team-logo")
          )
          .append($("<span>").addClass("team-name").text(team.name));
        return link;
      });

      $(".team-grid-container").empty().append(teamCards);
    } else {
      $(".team-grid-container").text("No teams available.");
    }

    // TABLE
    data.standings.sort((a, b) => a.position - b.position);

    const rows = data.standings.map((team) => {
      return $("<tr>").append(
        $("<td>").text(team.position),
        $("<td>").text(team.team),
        $("<td>").text(team.played),
        $("<td>").text(team.wins),
        $("<td>").text(team.draws),
        $("<td>").text(team.losses),
        $("<td>").text(team.gf),
        $("<td>").text(team.ga),
        $("<td>").text(team.gd),
        $("<td>").html("<strong>" + team.points + "</strong>")
      );
    });
    $("#standings-table tbody").empty().append(rows);

    // FIXTURES
    const fixtureItems = data.fixtures.map((match) => {
      const link = $("<a>")
        .attr("href", match.link || "#")
        .addClass("fixture-link").html(`
      <strong>${match.home}</strong> vs 
      <strong>${match.away}</strong> 
      — <em>${match.date}</em>
    `);
      return $("<li>").append(link);
    });
    $("#fixture-list").empty().append(fixtureItems);
  })
  .fail(function (jq, status, err) {
    console.error("Failed to load league JSON:", status, err);
    $("#standings-table tbody").html(
      "<tr><td colspan='8'>Error loading data.</td></tr>"
    );
    $("#fixture-list").html("<li>Error loading fixtures.</li>");
  });
setInterval(() => {
  $.getJSON("../data/premierleague.json", updateTable);
}, 60000);

$(middle).append(titleSection, teamGridSection, tableSection, fixturesSection);

$("footer").before(middle);

// ! Footer
const footer = $("<p>").text("© 2025 Football Tribune. All rights reserved.");

$("footer").append(footer);
