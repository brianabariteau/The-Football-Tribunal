"use strict";

// ! Header
const logo = $("<h1>").addClass("logo");
const logoLink = $("<a>")
  .attr("href", "../../../index.html")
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
  { text: "Home", href: "../../../index.html", active: true },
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

/* ==========================================
   THE FOOTBALL TRIBUNE — VIEW ALL FIXTURES
========================================== */

const DATA_BY_SEASON = {
  "2025/26": "./data/premierleaguefixtures.json",
};

const TOURNAMENT_ORDER = [
  { id: "premier-league", label: "Premier League" },
  { id: "fa-cup", label: "FA Cup" },
  { id: "efl-cup", label: "EFL Cup" },
  { id: "community-shield", label: "Community Shield" },
  { id: "uefa-champions-league", label: "UEFA Champions League" },
  { id: "uefa-europa-league", label: "UEFA Europa League" },
  { id: "uefa-conference-league", label: "UEFA Conference League" },
  { id: "uefa-super-cup", label: "UEFA Super Cup" },
  { id: "fifa-club-world-cup", label: "FIFA Club World Cup" },
  { id: "fifa-intercontinental-cup", label: "FIFA Intercontinental Cup" },
];

const state = {
  selectedSeason: "2025/26",
  selectedTournament: "premier-league",
  selectedRound: null,
  tournamentMap: {},
};

/* ==========================================
   PAGE BUILD
========================================== */
function ensureMainExists() {
  if ($("main").length === 0) {
    $("body").append($("<main>"));
  }
}

function buildPageShell() {
  const main = $("main");
  main.empty().addClass("fixtures-main");

  const page = $("<section>").addClass("fixtures-page");

  const topBar = $("<div>").addClass("fixtures-topbar");
  const pageTitleWrap = $("<div>").addClass("fixtures-title-wrap");
  const pageTitle = $("<h2>")
    .addClass("fixtures-page-title")
    .text("View All Fixtures");
  const pageSubtitle = $("<p>")
    .addClass("fixtures-page-subtitle")
    .text(
      "Browse every competition, round, and match for the selected season.",
    );

  pageTitleWrap.append(pageTitle, pageSubtitle);

  const seasonControl = $("<div>").addClass("season-control");
  const seasonLabel = $("<label>").attr("for", "season-select").text("Season");
  const seasonSelect = $("<select>")
    .attr("id", "season-select")
    .addClass("season-select");

  Object.keys(DATA_BY_SEASON).forEach((season) => {
    const option = $("<option>").attr("value", season).text(season);
    if (season === state.selectedSeason) {
      option.prop("selected", true);
    }
    seasonSelect.append(option);
  });

  seasonControl.append(seasonLabel, seasonSelect);
  topBar.append(pageTitleWrap, seasonControl);

  const layout = $("<div>").addClass("fixtures-layout");

  const sidebar = $("<aside>").addClass("fixtures-sidebar");
  const tournamentNavWrap = $("<div>").addClass("sidebar-panel");
  const tournamentTitle = $("<h3>").text("Tournaments");
  const tournamentNav = $("<div>")
    .attr("id", "tournament-nav")
    .addClass("sidebar-nav");
  tournamentNavWrap.append(tournamentTitle, tournamentNav);

  const roundNavWrap = $("<div>").addClass("sidebar-panel");
  const roundTitle = $("<h3>").text("Rounds");
  const roundNav = $("<div>").attr("id", "round-nav").addClass("sidebar-nav");
  roundNavWrap.append(roundTitle, roundNav);

  sidebar.append(tournamentNavWrap, roundNavWrap);

  const center = $("<section>").addClass("fixtures-center");
  const fixturesHeader = $("<div>")
    .attr("id", "fixtures-header")
    .addClass("fixtures-content-header");
  const fixturesList = $("<div>")
    .attr("id", "fixtures-list")
    .addClass("fixtures-list");
  center.append(fixturesHeader, fixturesList);

  const rightPanel = $("<aside>").addClass("fixtures-right");
  const honoursPanel = $("<div>")
    .attr("id", "honours-panel")
    .addClass("sidebar-panel honours-panel");
  rightPanel.append(honoursPanel);

  layout.append(sidebar, center, rightPanel);
  page.append(topBar, layout);
  main.append(page);

  $("#season-select").on("change", async function () {
    state.selectedSeason = $(this).val();
    await loadSeasonData();
  });
}

/* ==========================================
   HELPERS
========================================== */
function slugify(text) {
  return text
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/\./g, "")
    .replace(/\s+/g, "-");
}

function formatCompetitionLabel(label) {
  if (!label) return "";

  return label
    .replace(/\bUefa\b/gi, "UEFA")
    .replace(/\bFifa\b/gi, "FIFA")
    .replace(/\bEfl\b/gi, "EFL")
    .replace(/\bFc\b/g, "FC")
    .replace(/\bAfc\b/g, "AFC")
    .replace(/\bCf\b/g, "CF");
}

function prettifyRoundLabel(key) {
  if (!key) return "";

  const cleaned = key
    .replace(/([a-z])([A-Z])/g, "$1 $2")
    .replace(/-/g, " ")
    .replace(/\s+/g, " ")
    .trim();

  const lower = cleaned.toLowerCase();

  if (/^matchday\s*\d+$/i.test(cleaned)) {
    const num = cleaned.match(/\d+/)?.[0] || "";
    return `Matchday ${num}`;
  }

  if (/^league phase matchday\s*\d+$/i.test(lower)) {
    const num = cleaned.match(/\d+/)?.[0] || "";
    return `League Phase Matchday ${num}`;
  }

  return formatCompetitionLabel(
    cleaned.replace(/\b\w/g, (char) => char.toUpperCase()),
  );
}

function isFixtureObject(obj) {
  return (
    obj &&
    typeof obj === "object" &&
    !Array.isArray(obj) &&
    ("home" in obj || "away" in obj || "date" in obj || "fixtureType" in obj)
  );
}

function normalizeFixturesObject(fixturesObj) {
  return Object.entries(fixturesObj).map(([fixtureId, fixture]) => ({
    fixtureId,
    matchday: fixture.matchday || null,
    fixtureType: fixture.fixtureType || "",
    home: fixture.home || "",
    away: fixture.away || "",
    date: fixture.date || "",
    time: fixture.time || "",
    score: fixture.score || "",
    link: fixture.link || "#",
  }));
}

function extractRoundsFromObject(roundsObject) {
  return Object.entries(roundsObject).map(([roundKey, fixturesObj]) => ({
    roundKey,
    roundLabel: prettifyRoundLabel(roundKey),
    fixtures: normalizeFixturesObject(fixturesObj),
  }));
}

function extractRoundsFromArray(roundsArray) {
  if (!Array.isArray(roundsArray)) {
    return [];
  }

  const rounds = [];

  roundsArray.forEach((entry, index) => {
    if (!entry || typeof entry !== "object" || Array.isArray(entry)) {
      return;
    }

    const entries = Object.entries(entry);

    entries.forEach(([roundKey, value]) => {
      if (value == null || typeof value !== "object") {
        return;
      }

      // Case: single fixture stored directly inside object
      if (isFixtureObject(value)) {
        rounds.push({
          roundKey: `${slugify(roundKey)}-${index + 1}`,
          roundLabel: prettifyRoundLabel(roundKey),
          fixtures: [
            {
              fixtureId: roundKey,
              matchday: null,
              fixtureType: value.fixtureType || prettifyRoundLabel(roundKey),
              home: value.home || "",
              away: value.away || "",
              date: value.date || "",
              time: value.time || "",
              score: value.score || "",
              link: value.link || "#",
            },
          ],
        });
        return;
      }

      // Case: normal round object with many fixtures
      rounds.push({
        roundKey: slugify(roundKey),
        roundLabel: prettifyRoundLabel(roundKey),
        fixtures: normalizeFixturesObject(value),
      });
    });
  });

  return rounds;
}

function buildTournamentMap(data) {
  const map = {};
  const honours = data.honours || {};
  const continental = data.continental || {};
  const international = data.international || {};

  map["premier-league"] = {
    id: "premier-league",
    label: "Premier League",
    rounds: extractRoundsFromObject(data.matchdays || {}),
    honours: honours["premier-league"] || {},
  };

  map["fa-cup"] = {
    id: "fa-cup",
    label: "FA Cup",
    rounds: extractRoundsFromArray(data["fa cup"] || []),
    honours: honours["fa-cup"] || {},
  };

  map["efl-cup"] = {
    id: "efl-cup",
    label: "EFL Cup",
    rounds: extractRoundsFromArray(data["efl cup"] || []),
    honours: honours["efl-cup"] || {},
  };

  map["community-shield"] = {
    id: "community-shield",
    label: "Community Shield",
    rounds: extractRoundsFromArray(data["community shield"] || []),
    honours: honours["community-shield"] || {},
  };

  map["uefa-champions-league"] = {
    id: "uefa-champions-league",
    label: "UEFA Champions League",
    rounds: extractRoundsFromArray(continental["uefa champions league"] || []),
    honours: honours["uefa-champions-league"] || {},
  };

  map["uefa-europa-league"] = {
    id: "uefa-europa-league",
    label: "UEFA Europa League",
    rounds: extractRoundsFromArray(continental["uefa europa league"] || []),
    honours: honours["uefa-europa-league"] || {},
  };

  map["uefa-conference-league"] = {
    id: "uefa-conference-league",
    label: "UEFA Conference League",
    rounds: extractRoundsFromArray(continental["uefa conference league"] || []),
    honours: honours["uefa-conference-league"] || {},
  };

  map["uefa-super-cup"] = {
    id: "uefa-super-cup",
    label: "UEFA Super Cup",
    rounds: extractRoundsFromArray(continental["uefa super cup"] || []),
    honours: honours["uefa-super-cup"] || {},
  };

  map["fifa-club-world-cup"] = {
    id: "fifa-club-world-cup",
    label: "FIFA Club World Cup",
    rounds: extractRoundsFromArray(international["fifa club world cup"] || []),
    honours: honours["fifa-club-world-cup"] || {},
  };

  map["fifa-intercontinental-cup"] = {
    id: "fifa-intercontinental-cup",
    label: "FIFA Intercontinental Cup",
    rounds: extractRoundsFromArray(
      international["fifa intercontinal cup"] ||
        international["fifa intercontinental cup"] ||
        [],
    ),
    honours: honours["fifa-intercontinental-cup"] || {},
  };

  return map;
}

function getSelectedTournamentData() {
  return state.tournamentMap[state.selectedTournament] || null;
}

function getSelectedRoundData() {
  const tournament = getSelectedTournamentData();
  if (!tournament) return null;

  return (
    tournament.rounds.find((round) => round.roundKey === state.selectedRound) ||
    null
  );
}

function getAllFixtureDates(fixtures) {
  return fixtures.map((fixture) => fixture.date).filter(Boolean);
}

function setDefaultRound() {
  const tournament = getSelectedTournamentData();

  if (!tournament) {
    state.selectedRound = null;
    return;
  }

  const hasCurrentRound = tournament.rounds.some(
    (round) => round.roundKey === state.selectedRound,
  );

  if (!hasCurrentRound) {
    state.selectedRound = tournament.rounds[0]?.roundKey || null;
  }
}

/* ==========================================
   RENDERERS
========================================== */
function renderTournamentNav() {
  const tournamentNav = $("#tournament-nav");
  tournamentNav.empty();

  TOURNAMENT_ORDER.forEach((competition) => {
    const tournament = state.tournamentMap[competition.id];
    const roundCount = tournament?.rounds?.length || 0;

    const btn = $("<button>")
      .addClass("sidebar-button tournament-button")
      .toggleClass("active", state.selectedTournament === competition.id)
      .attr("type", "button")
      .append(
        $("<span>").addClass("button-main").text(competition.label),
        $("<span>")
          .addClass("button-meta")
          .text(
            roundCount > 0
              ? `${roundCount} round${roundCount === 1 ? "" : "s"}`
              : "No fixtures",
          ),
      )
      .on("click", function () {
        state.selectedTournament = competition.id;
        setDefaultRound();
        renderAll();
      });

    tournamentNav.append(btn);
  });
}

function renderRoundNav() {
  const roundNav = $("#round-nav");
  roundNav.empty();

  const tournament = getSelectedTournamentData();

  if (!tournament || tournament.rounds.length === 0) {
    roundNav.append(
      $("<div>")
        .addClass("empty-nav-state")
        .text("No rounds available for this competition yet."),
    );
    return;
  }

  tournament.rounds.forEach((round) => {
    const btn = $("<button>")
      .addClass("sidebar-button round-button")
      .toggleClass("active", state.selectedRound === round.roundKey)
      .attr("type", "button")
      .text(round.roundLabel)
      .on("click", function () {
        state.selectedRound = round.roundKey;
        renderRoundNav();
        renderFixturesSection();
        renderHonoursPanel();
      });

    roundNav.append(btn);
  });
}

function renderFixturesSection() {
  const tournament = getSelectedTournamentData();
  const round = getSelectedRoundData();

  const fixturesHeader = $("#fixtures-header");
  const fixturesList = $("#fixtures-list");

  fixturesHeader.empty();
  fixturesList.empty();

  if (!tournament) {
    fixturesHeader.append($("<h3>").text("Fixtures"));
    fixturesList.append(
      $("<div>").addClass("empty-fixtures").text("No tournament selected."),
    );
    return;
  }

  fixturesHeader.append(
    $("<div>")
      .addClass("fixtures-title-block")
      .append(
        $("<h3>").text(tournament.label),
        $("<p>").text(round ? round.roundLabel : "No round selected"),
      ),
  );

  if (!round || round.fixtures.length === 0) {
    fixturesList.append(
      $("<div>")
        .addClass("empty-fixtures")
        .text("No fixtures have been added for this round yet."),
    );
    return;
  }

  round.fixtures.forEach((fixture) => {
    const card = $("<article>").addClass("fixture-card");

    const topRow = $("<div>").addClass("fixture-top");
    const badge = $("<div>")
      .addClass("fixture-badge")
      .text(fixture.fixtureType || round.roundLabel);

    const datetime = $("<div>")
      .addClass("fixture-datetime")
      .text([fixture.date, fixture.time].filter(Boolean).join(" • "));

    topRow.append(badge, datetime);

    const middleRow = $("<div>").addClass("fixture-middle");

    const home = $("<div>").addClass("team team-home").text(fixture.home);
    const score = $("<div>")
      .addClass("fixture-score")
      .text(
        fixture.score && fixture.score.trim() !== "" ? fixture.score : "vs",
      );
    const away = $("<div>").addClass("team team-away").text(fixture.away);

    middleRow.append(home, score, away);

    const bottomRow = $("<div>").addClass("fixture-bottom");
    const link = $("<a>")
      .addClass("fixture-link")
      .attr("href", fixture.link || "#")
      .text("View Match");

    bottomRow.append(link);

    card.append(topRow, middleRow, bottomRow);
    fixturesList.append(card);
  });
}

function renderHonoursPanel() {
  const panel = $("#honours-panel");
  panel.empty();

  const tournament = getSelectedTournamentData();
  const round = getSelectedRoundData();

  if (!tournament) {
    panel.append($("<h3>").text("Honours"));
    panel.append($("<p>").text("No tournament selected."));
    return;
  }

  const allFixtures = tournament.rounds.flatMap((item) => item.fixtures);
  const totalFixtures = allFixtures.length;
  const totalRounds = tournament.rounds.length;
  const roundFixtures = round?.fixtures?.length || 0;
  const dates = getAllFixtureDates(allFixtures);

  panel.append($("<h3>").text("Competition Summary"));

  const list = $("<div>").addClass("honours-stats");

  const stats = [
    { label: "Season", value: state.selectedSeason },
    { label: "Competition", value: tournament.label },
    { label: "Rounds", value: String(totalRounds) },
    { label: "Fixtures", value: String(totalFixtures) },
    { label: "Selected Round", value: round?.roundLabel || "—" },
    { label: "Round Fixtures", value: String(roundFixtures) },
    { label: "First Listed Date", value: dates[0] || "—" },
    { label: "Last Listed Date", value: dates[dates.length - 1] || "—" },
  ];

  stats.forEach((stat) => {
    const row = $("<div>").addClass("honours-stat-row");
    row.append(
      $("<span>").addClass("stat-label").text(stat.label),
      $("<span>").addClass("stat-value").text(stat.value),
    );
    list.append(row);
  });

  panel.append(list);

  panel.append(
    $("<div>")
      .addClass("honours-note")
      .text(
        "This panel is currently acting as a tournament summary based on your fixture JSON.",
      ),
  );
}

function renderHonoursPanel() {
  const panel = $("#honours-panel");
  panel.empty();

  const tournament = getSelectedTournamentData();
  const round = getSelectedRoundData();

  if (!tournament) {
    panel.append($("<h3>").text("Competition Summary"));
    panel.append($("<p>").text("No tournament selected."));
    return;
  }

  const allFixtures = tournament.rounds.flatMap((item) => item.fixtures);
  const totalFixtures = allFixtures.length;
  const totalRounds = tournament.rounds.length;
  const roundFixtures = round?.fixtures?.length || 0;
  const dates = getAllFixtureDates(allFixtures);

  panel.append($("<h3>").text("Competition Summary"));

  const stats = $("<div>").addClass("honours-stats");

  const statItems = [
    { label: "Season", value: state.selectedSeason },
    { label: "Competition", value: tournament.label },
    { label: "Rounds", value: String(totalRounds) },
    { label: "Fixtures", value: String(totalFixtures) },
    { label: "Selected Round", value: round?.roundLabel || "—" },
    { label: "Round Fixtures", value: String(roundFixtures) },
    { label: "First Listed Date", value: dates[0] || "—" },
    { label: "Last Listed Date", value: dates[dates.length - 1] || "—" },
  ];

  statItems.forEach((stat) => {
    const row = $("<div>").addClass("honours-stat-row");
    row.append(
      $("<span>").addClass("stat-label").text(stat.label),
      $("<span>").addClass("stat-value").text(stat.value),
    );
    stats.append(row);
  });

  panel.append(stats);

  const honoursTitle = $("<h4>")
    .addClass("honours-list-title")
    .text("Honours List");

  panel.append(honoursTitle);

  const honoursEntries = Object.values(tournament.honours || {}).sort(
    (a, b) => b.amount - a.amount || a.name.localeCompare(b.name),
  );

  if (honoursEntries.length === 0) {
    panel.append(
      $("<p>")
        .addClass("honours-note")
        .text("No honours data has been added for this competition yet."),
    );
    return;
  }

  const honoursList = $("<ul>").addClass("honours-list");

  honoursEntries.forEach((club, index) => {
    const titleText = club.amount === 1 ? "title" : "titles";

    const item = $("<li>").addClass("honours-list-item");

    item.append(
      $("<span>")
        .addClass("honours-rank")
        .text(`${index + 1}.`),
      $("<span>").addClass("honours-club-name").text(club.name),
      $("<span>")
        .addClass("honours-club-amount")
        .text(`${club.amount} ${titleText}`),
    );

    honoursList.append(item);
  });

  panel.append(honoursList);
}

function renderAll() {
  renderTournamentNav();
  renderRoundNav();
  renderFixturesSection();
  renderHonoursPanel();
}

/* ==========================================
   DATA LOADING
========================================== */
async function loadSeasonData() {
  const dataUrl = DATA_BY_SEASON[state.selectedSeason];

  try {
    const response = await fetch(dataUrl);

    if (!response.ok) {
      throw new Error(`Could not load data file: ${dataUrl}`);
    }

    const data = await response.json();
    state.tournamentMap = buildTournamentMap(data);

    if (!state.tournamentMap[state.selectedTournament]) {
      state.selectedTournament = "premier-league";
    }

    setDefaultRound();
    renderAll();
  } catch (error) {
    console.error(error);

    $("#tournament-nav").empty();
    $("#round-nav").empty();
    $("#fixtures-header").empty();
    $("#fixtures-list")
      .empty()
      .append(
        $("<div>")
          .addClass("empty-fixtures")
          .text(
            "Unable to load fixture data. Check the JSON path in DATA_BY_SEASON.",
          ),
      );
    $("#honours-panel")
      .empty()
      .append($("<h3>").text("Competition Summary"))
      .append($("<p>").text("No data available."));
  }
}

/* ==========================================
   INIT
========================================== */
$(async function () {
  ensureMainExists();
  buildPageShell();
  await loadSeasonData();
});

// ! Footer
const footer = $("<p>").text("© 2025 Football Tribune. All rights reserved.");

$("footer").append(footer);
