"use strict";

// ! Header
const logo = $("<h1>").addClass("logo");
const logoLink = $("<a>")
  .attr("href", "../../../main-page/index.html")
  .append(
    $("<img>")
      .attr("src", "../../../assets/Vintage Soccer Tribune Emblem.png")
      .attr("alt", "The Football Tribunal")
      .addClass("logo-img"),
  );

const logoText = $("<span>").text("The Football Tribunal");

$(logo).append(logoLink, logoText);

const navHeader = $("<nav>");
const navList = $("<ul>").addClass("nav-links");

const navItems = [
  { text: "Home", href: "../../../main-page/index.html", active: true },
  { text: "Leagues", href: "../../leagues.html" },
  { text: "News", href: "../../../news-page/news.html" },
  { text: "Info", href: "../../../info-page/info.html" },
  { text: "Shop", href: "../../../shop-page/shop.html" },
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
  .attr("src", "../../../assets/league-logos/Premier-League.png")
  .attr("alt", "Premier League Logo")
  .addClass("league-logo lazy");

const title = $("<div>")
  .append($("<h2>").text("Premier League"))
  .append(
    $("<p>").text(
      "The Premier League, based in England, is widely regarded as the most popular and competitive football league in the world. Featuring 20 clubs who play 38 matches each season, it showcases iconic teams such as Manchester United, Liverpool, Arsenal, Chelsea, and Manchester City. Known for its fast-paced style, global fanbase, and record-breaking TV deals, the Premier League attracts the best players and managers from around the globe.",
    ),
  )
  .append(
    $("<p>").text(
      "Beyond the league title, English clubs also compete in domestic trophies like the FA Cup, EFL Cup (Carabao Cup), and the FA Community Shield, making each season packed with opportunities for glory. With its mix of history, drama, and world-class talent, the Premier League stands as the benchmark of modern football.",
    ),
  );

$(titleSection).append(titleImg, title);

// ===============================
// * TEAM GRID SECTION
// ===============================
const teamGridSection = $("<section>").addClass("team-grid");
teamGridSection.append($("<h3>").text("Teams in the 2025-2026 Season"));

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
  $("<tr>").append($("<td>").attr("colspan", 8).text("Loading table...")),
);

$(table).append(thead, tbody);
$(tableSection).append(table);

// * Upcoming Fixtures
/*const fixturesSection = $("<section>")
  .addClass("league-fixtures")
  .append($("<h3>").text("Upcoming Fixtures"));

const leagueFixturesWrapper = $("<div>")
  .addClass("fixture-group")
  .append($("<h4>").text("Next League Matchday"));

const leagueFixturesList = $("<ul>")
  .attr("id", "fixture-list")
  .append($("<li>").text("Loading fixtures..."));

leagueFixturesWrapper.append(leagueFixturesList);

const tournamentFixturesWrapper = $("<div>")
  .addClass("fixture-group")
  .append($("<h4>").text("Upcoming Cups & Tournaments"));

const faCupTournamentFixturesWrapper = $("<div>")
  .addClass("fixture-subgroup")
  .append($("<h5>").text("FA Cup"));

const eflCupTournamentFixturesWrapper = $("<div>")
  .addClass("fixture-subgroup")
  .append($("<h5>").text("EFL Cup"));

const communityShieldTournamentFixturesWrapper = $("<div>")
  .addClass("fixture-subgroup")
  .append($("<h5>").text("Community Shield"));

const continentalTournamentFixturesWrapper = $("<div>")
  .addClass("fixture-subgroup")
  .append(
    $("<h5>").text(
      "Continental Tournaments (Champions League, Europa League, Conference League, Super Cup)",
    ),
  );

const internationalTournamentFixturesWrapper = $("<div>")
  .addClass("fixture-subgroup")
  .append(
    $("<h5>").text(
      "International Tournaments (Club World Cup, Intercontinental Cup)",
    ),
  );

const tournamentFixturesList = $("<ul>")
  .attr("id", "tournament-fixture-list")
  .append($("<li>").text("Loading fixtures..."));

faCupTournamentFixturesWrapper.append(tournamentFixturesList.clone());
eflCupTournamentFixturesWrapper.append(tournamentFixturesList.clone());
communityShieldTournamentFixturesWrapper.append(tournamentFixturesList.clone());
continentalTournamentFixturesWrapper.append(tournamentFixturesList.clone());
internationalTournamentFixturesWrapper.append(tournamentFixturesList.clone());

tournamentFixturesWrapper.append(
  faCupTournamentFixturesWrapper,
  eflCupTournamentFixturesWrapper,
  communityShieldTournamentFixturesWrapper,
  continentalTournamentFixturesWrapper,
  internationalTournamentFixturesWrapper,
);

$(fixturesSection).append(leagueFixturesWrapper, tournamentFixturesWrapper);

const tournamentFixturesWrapper = $("<div>")
  .addClass("fixture-group")
  .attr("id", "tournament-fixtures-wrapper")
  .append($("<h4>").text("Upcoming Cups & Tournaments"));

const tournamentFixturesContent = $("<div>")
  .attr("id", "tournament-fixtures-content")
  .append($("<p>").text("Loading fixtures..."));

tournamentFixturesWrapper.append(tournamentFixturesContent);

const viewAllFixtures = $("<a>")
  .attr("href", "./premierleaguefixtures.html")
  .addClass("view-all-link")
  .text("View All Fixtures →");

$(fixturesSection).append(viewAllFixtures);*/
// * Upcoming Fixtures
const fixturesSection = $("<section>")
  .addClass("league-fixtures")
  .append($("<h3>").text("Upcoming Fixtures"));

const leagueFixturesWrapper = $("<div>")
  .addClass("fixture-group")
  .append($("<h4>").text("Next League Matchday"));

const leagueFixturesList = $("<ul>")
  .attr("id", "fixture-list")
  .append($("<li>").text("Loading fixtures..."));

leagueFixturesWrapper.append(leagueFixturesList);

const tournamentFixturesWrapper = $("<div>")
  .addClass("fixture-group")
  .attr("id", "tournament-fixtures-wrapper")
  .append($("<h4>").text("Upcoming Cups & Tournaments"));

const tournamentFixturesContent = $("<div>")
  .attr("id", "tournament-fixtures-content")
  .append($("<p>").text("Loading fixtures..."));

tournamentFixturesWrapper.append(tournamentFixturesContent);

$(fixturesSection).append(leagueFixturesWrapper, tournamentFixturesWrapper);

const viewAllFixtures = $("<a>")
  .attr("href", "./premierleaguefixtures.html")
  .addClass("view-all-link")
  .text("View All Fixtures →");

$(fixturesSection).append(viewAllFixtures);
// ===============================
// HELPERS
// ===============================
/*function parseFixtureDate(dateString, timeString) {
  if (!dateString) {
    return null;
  }

  const cleanedDate = dateString
    .replace(/^[A-Za-z]{3}\s/, "")
    .replace(/,/g, "");
  const safeTime = timeString || "00:00";
  const parsed = new Date(`${cleanedDate} ${safeTime}`);

  return Number.isNaN(parsed.getTime()) ? null : parsed;
}

function formatFixtureText(match) {
  const timeText = match.time ? ` at ${match.time}` : "";
  return `
      <strong>${match.home}</strong> vs 
      <strong>${match.away}</strong>
      — <em>${match.date}${timeText}</em>
    `;
}

function buildFixtureListItems(matches, emptyMessage) {
  if (!matches.length) {
    return [$("<li>").text(emptyMessage)];
  }

  return matches.map((match) => {
    const labelPrefix = match.competitionLabel
      ? `<span class="fixture-competition">${match.competitionLabel}:</span> `
      : "";

    const link = $("<a>")
      .attr("href", match.link || "#")
      .addClass("fixture-link")
      .html(`${labelPrefix}${formatFixtureText(match)}`);

    return $("<li>").append(link);
  });
}

function flattenLeagueFixtures(matchdaysData) {
  return Object.entries(matchdaysData || {}).flatMap(
    ([matchdayKey, matches]) => {
      return Object.values(matches || {}).map((match) => {
        const matchdayNumber = Number(
          String(matchdayKey).replace("matchday", ""),
        );
        return {
          ...match,
          competitionType: "league",
          competitionLabel: `Matchday ${matchdayNumber}`,
          matchday: match.matchday || matchdayNumber,
          kickoff: parseFixtureDate(match.date, match.time),
        };
      });
    },
  );
}

function flattenTournamentFixtures(fixturesData) {
  const sections = [
    { key: "fa cup", label: "FA Cup" },
    { key: "efl cup", label: "EFL Cup" },
    { key: "continental", label: "Continental" },
    { key: "interntional", label: "International" },
    { key: "international", label: "International" },
  ];

  const flattened = [];

  sections.forEach((section) => {
    const competitionBucket = fixturesData[section.key];
    if (!competitionBucket) {
      return;
    }

    if (Array.isArray(competitionBucket)) {
      competitionBucket.forEach((match) => {
        flattened.push({
          ...match,
          competitionType: "tournament",
          competitionLabel: section.label,
          kickoff: parseFixtureDate(match.date, match.time),
        });
      });
      return;
    }

    Object.entries(competitionBucket).forEach(
      ([competitionName, competitionMatches]) => {
        if (!Array.isArray(competitionMatches)) {
          return;
        }

        competitionMatches.forEach((match) => {
          flattened.push({
            ...match,
            competitionType: "tournament",
            competitionLabel: competitionName,
            kickoff: parseFixtureDate(match.date, match.time),
          });
        });
      },
    );
  });

  return flattened;
}

function renderLeagueData(data) {
  // TEAMS
  data.teams.sort((a, b) =>
    a.nickname.toLowerCase().localeCompare(b.nickname.toLowerCase()),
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
            .addClass("team-logo"),
        )
        .append($("<span>").addClass("team-name").text(team.name));
      return link;
    });

    $(".team-grid-container").empty().append(teamCards);
  } else {
    $(".team-grid-container").text("No teams available.");
  }
}
*/

// * FIXTURES HELPERS
function parseFixtureDate(dateString, timeString) {
  if (!dateString) return null;

  const cleanedDate = dateString
    .replace(/^[A-Za-z]{3}\s/, "")
    .replace(/,/g, "");

  const safeTime = timeString || "00:00";
  const parsed = new Date(`${cleanedDate} ${safeTime}`);

  return Number.isNaN(parsed.getTime()) ? null : parsed;
}

function flattenLeagueFixtures(matchdaysData) {
  return Object.entries(matchdaysData || {}).flatMap(
    ([matchdayKey, matches]) => {
      return Object.values(matches || {}).map((match) => {
        const matchdayNumber = Number(
          String(matchdayKey).replace("matchday", ""),
        );

        return {
          ...match,
          matchday: match.matchday || matchdayNumber,
          kickoff: parseFixtureDate(match.date, match.time),
        };
      });
    },
  );
}

function renderUpcomingLeagueFixtures(data) {
  const now = new Date();

  const leagueFixtures = flattenLeagueFixtures(data.matchdays)
    .filter((match) => match.kickoff && match.kickoff >= now)
    .sort((a, b) => a.kickoff - b.kickoff);

  if (!leagueFixtures.length) {
    $("#fixture-list").html("<li>No upcoming league fixtures available.</li>");
    return;
  }

  const nextMatchday = leagueFixtures[0].matchday;
  const nextLeagueFixtures = leagueFixtures.filter(
    (match) => match.matchday === nextMatchday,
  );

  const fixtureItems = nextLeagueFixtures.map((match) => {
    const timeText = match.time ? ` at ${match.time}` : "";

    const link = $("<a>")
      .attr("href", match.link || "#")
      .addClass("fixture-link").html(`
        <strong>${match.home}</strong> vs 
        <strong>${match.away}</strong>
        — <em>${match.date}${timeText}</em>
      `);

    return $("<li>").append(link);
  });

  $("#fixture-list").empty().append(fixtureItems);
}

function formatFixtureText(match) {
  const timeText = match.time ? ` at ${match.time}` : "";
  return `
    <strong>${match.home}</strong> vs 
    <strong>${match.away}</strong>
    — <em>${match.date}${timeText}</em>
  `;
}

function buildFixtureList(matches) {
  const items = matches.map((match) => {
    const link = $("<a>")
      .attr("href", match.link || "#")
      .addClass("fixture-link")
      .html(formatFixtureText(match));

    return $("<li>").append(link);
  });

  return $("<ul>").append(items);
}

function flattenRoundObject(roundObject) {
  return Object.values(roundObject || {}).map((match) => ({
    ...match,
    kickoff: parseFixtureDate(match.date, match.time),
  }));
}

function flattenArrayCompetition(competitionArray) {
  return (competitionArray || []).flatMap((entry) => {
    if (Array.isArray(entry)) {
      return entry.flatMap((item) => flattenRoundObject(item));
    }

    if (typeof entry === "object" && entry !== null) {
      return Object.values(entry).flatMap((roundMatches) =>
        flattenRoundObject(roundMatches),
      );
    }

    return [];
  });
}

function flattenNamedCompetitionObject(competitionObject) {
  const results = [];

  Object.entries(competitionObject || {}).forEach(
    ([competitionName, matches]) => {
      let flattenedMatches = [];

      if (Array.isArray(matches)) {
        flattenedMatches = matches.flatMap((entry) => {
          if (
            typeof entry === "object" &&
            entry !== null &&
            !Array.isArray(entry)
          ) {
            return Object.values(entry).flatMap((roundMatches) =>
              flattenRoundObject(roundMatches),
            );
          }
          return [];
        });
      } else if (typeof matches === "object" && matches !== null) {
        flattenedMatches = flattenRoundObject(matches);
      }

      if (flattenedMatches.length) {
        results.push({
          name: competitionName,
          matches: flattenedMatches,
        });
      }
    },
  );

  return results;
}

function renderTournamentFixtures(data) {
  const now = new Date();
  const container = $("#tournament-fixtures-content");
  container.empty();

  const sections = [];

  // FA Cup
  const faCupMatches = flattenArrayCompetition(data["fa cup"])
    .filter((match) => match.kickoff && match.kickoff >= now)
    .sort((a, b) => a.kickoff - b.kickoff);

  if (faCupMatches.length) {
    sections.push({
      title: "FA Cup",
      matches: faCupMatches,
    });
  }

  // EFL Cup
  const eflCupMatches = flattenArrayCompetition(data["efl cup"])
    .filter((match) => match.kickoff && match.kickoff >= now)
    .sort((a, b) => a.kickoff - b.kickoff);

  if (eflCupMatches.length) {
    sections.push({
      title: "EFL Cup",
      matches: eflCupMatches,
    });
  }

  // Community Shield
  const communityShieldMatches = flattenArrayCompetition(
    data["community shield"],
  )
    .filter((match) => match.kickoff && match.kickoff >= now)
    .sort((a, b) => a.kickoff - b.kickoff);

  if (communityShieldMatches.length) {
    sections.push({
      title: "Community Shield",
      matches: communityShieldMatches,
    });
  }

  // Continental competitions
  const continentalCompetitions = flattenNamedCompetitionObject(
    data["continental"],
  );
  continentalCompetitions.forEach((competition) => {
    const upcomingMatches = competition.matches
      .filter((match) => match.kickoff && match.kickoff >= now)
      .sort((a, b) => a.kickoff - b.kickoff);

    if (upcomingMatches.length) {
      sections.push({
        title: toTitleCase(competition.name),
        matches: upcomingMatches,
      });
    }
  });

  // International competitions
  const internationalCompetitions = flattenNamedCompetitionObject(
    data["international"],
  );
  internationalCompetitions.forEach((competition) => {
    const upcomingMatches = competition.matches
      .filter((match) => match.kickoff && match.kickoff >= now)
      .sort((a, b) => a.kickoff - b.kickoff);

    if (upcomingMatches.length) {
      sections.push({
        title: toTitleCase(competition.name),
        matches: upcomingMatches,
      });
    }
  });

  if (!sections.length) {
    $("#tournament-fixtures-wrapper").hide();
    return;
  }

  $("#tournament-fixtures-wrapper").show();

  sections.forEach((section) => {
    const subgroup = $("<div>").addClass("fixture-subgroup");
    subgroup.append($("<h5>").text(section.title));
    subgroup.append(buildFixtureList(section.matches));
    container.append(subgroup);
  });
}

function toTitleCase(text) {
  return String(text)
    .split(" ")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

function loadFixtureData() {
  $.getJSON("./data/premierleaguefixtures.json")
    .done(function (data) {
      renderUpcomingLeagueFixtures(data);
      renderTournamentFixtures(data);
    })
    .fail(function (status, err) {
      console.error("Failed to load fixtures JSON:", status, err);
      $("#fixture-list").html("<li>Error loading fixtures.</li>");
      $("#tournament-fixtures-content").html("<p>Error loading fixtures.</p>");
    });
}

loadFixtureData();
setInterval(loadFixtureData, 60000);

// * STANDINGS HELPERS
function sortTeamsForStandings(teams) {
  return [...teams].sort((a, b) => {
    return (
      b.points - a.points ||
      b.gd - a.gd ||
      b.gf - a.gf ||
      a.ga - b.ga ||
      b.wins - a.wins ||
      a.losses - b.losses ||
      a.draws - b.draws
    );
  });
}

function renderTeamGrid(teams) {
  const alphabeticalTeams = [...teams].sort((a, b) =>
    (a.nickname || a.name).localeCompare(b.nickname || b.name),
  );

  if (!alphabeticalTeams.length) {
    $(".team-grid-container").text("No teams available.");
    return;
  }

  const teamCards = alphabeticalTeams.map((team) => {
    return $("<a>")
      .attr("href", team.link || "#")
      .addClass("team-card")
      .append(
        $("<img>")
          .attr("src", team.logo)
          .attr("alt", `${team.name} logo`)
          .addClass("team-logo"),
      )
      .append(
        $("<span>")
          .addClass("team-name")
          .text(team.nickname || team.name),
      );
  });

  $(".team-grid-container").empty().append(teamCards);
}

function renderStandingsTable(teams) {
  if (!teams.length) {
    $("#standings-table tbody").html(
      "<tr><td colspan='10'>No standings available.</td></tr>",
    );
    return;
  }

  const sortedTeams = sortTeamsForStandings(teams);

  const rows = sortedTeams.map((team, index) => {
    return $("<tr>").append(
      $("<td>").text(index + 1),
      $("<td>").text(team.nickname || team.name),
      $("<td>").text(team.played),
      $("<td>").text(team.wins),
      $("<td>").text(team.draws),
      $("<td>").text(team.losses),
      $("<td>").text(team.gf),
      $("<td>").text(team.ga),
      $("<td>").text(team.gd),
      $("<td>").html("<strong>" + team.points + "</strong>"),
    );
  });

  $("#standings-table tbody").empty().append(rows);
}

function loadLeagueData() {
  $.getJSON("./data/premierleague.json")
    .done(function (data) {
      const teams = data.teams || [];
      renderTeamGrid(teams);
      renderStandingsTable(teams);
    })
    .fail(function (status, err) {
      console.error("Failed to load league JSON:", status, err);
      $("#standings-table tbody").html(
        "<tr><td colspan='10'>Error loading standings.</td></tr>",
      );
      $(".team-grid-container").text("Error loading teams.");
    });
}

loadLeagueData();
setInterval(loadLeagueData, 60000);

$(middle).append(titleSection, teamGridSection, tableSection, fixturesSection);

$("footer").before(middle);

// ! Footer
const footer = $("<p>").text("© 2025 Football Tribune. All rights reserved.");

$("footer").append(footer);
