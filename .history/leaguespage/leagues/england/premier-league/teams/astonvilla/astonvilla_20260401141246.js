"use strict";

/* ================================================
   HEADER
================================================ */
const logo = $("<h1>").addClass("logo");
const logoLink = $("<a>")
  .attr("href", "../../../../../../index.html")
  .append(
    $("<img>")
      .attr("src", "../../../../../../assets/Vintage Soccer Tribune Emblem.png")
      .attr("alt", "The Football Tribunal")
      .addClass("logo-img"),
  );

const logoText = $("<span>").text("The Football Tribunal");
$(logo).append(logoLink, logoText);

const navHeader = $("<nav>");
const navList = $("<ul>").addClass("nav-links");

const navItems = [
  { text: "Home", href: "../../../../../../index.html" },
  { text: "Leagues", href: "../../../../../leaguespage.html", active: true },
  { text: "News", href: "../../../../../../news/news.html" },
  { text: "Info", href: "../../../../../../info/info.html" },
  { text: "Shop", href: "../../../../../../shop/shop.html" },
];

navItems.forEach((item) => {
  const list = $("<li>");
  const link = $("<a>").attr("href", item.href).text(item.text);

  if (item.active) {
    link.addClass("active");
  }

  $(list).append(link);
  $(navList).append(list);
});

$(navHeader).append(navList);
$("header").append(logo, navHeader);

/* ================================================
   CONFIG
================================================ */
const TEAM_NAME = "Aston Villa F.C.";

const AVAILABLE_SEASONS = {
  "2025/26": {
    team: "./astonvilla.json",
    fixtures: "../../data/premier-league-fixtures-2025-26.json",
  },
  "2024/25": {
    team: "./astonvilla2024-25.json",
    fixtures: "../../data/premier-league-fixtures-2024-25.json",
  },
  "2023/24": {
    team: "./astonvilla2023-24.json",
    fixtures: "../../data/premier-league-fixtures-2023-24.json",
  },
};

function getSeasonFromQuery() {
  const params = new URLSearchParams(window.location.search);
  const season = params.get("season");

  if (season && AVAILABLE_SEASONS[season]) {
    return season;
  }

  return "2025/26";
}

const teamPageState = {
  selectedSeason: getSeasonFromQuery(),
  selectedContent: "squad",
};

/* ================================================
   MAIN LAYOUT GRID
================================================ */
const pageMain = $("<main>").addClass("team-layout");

/* ================================================
   LEFT COLUMN — FIXTURES
================================================ */
const leftColumn = $("<aside>").addClass("fixtures-column");

const fixturesSection = $("<section>")
  .addClass("fixtures-section")
  .append($("<h2>").text("Fixtures"));

function createFixtureBlock(title, className) {
  return $("<div>")
    .addClass("fixture-category")
    .append($("<h3>").text(title))
    .append($("<ul>").addClass(className));
}

fixturesSection.append(
  createFixtureBlock("Matchdays", "fixture-md"),
  createFixtureBlock("Cups", "fixture-cups"),
  createFixtureBlock("Continental", "fixture-continental"),
  createFixtureBlock("International", "fixture-international"),
);

const viewAllFixturesLink = $("<a>")
  .attr("id", "view-all-fixtures-link")
  .addClass("view-all-link")
  .text("View All Fixtures →");

leftColumn.append(fixturesSection, viewAllFixturesLink);

/* ================================================
   MIDDLE COLUMN
================================================ */
const middleColumn = $("<section>").addClass("team-main");

/* --- Team Header --- */
const teamHeader = $("<div>").addClass("team-header");

const crest = $("<img>").addClass("team-crest").attr("src", "").attr("alt", "");

const description = $("<div>")
  .addClass("team-description")
  .append($("<h1>").text("Team Name"))
  .append(
    $("<p>")
      .addClass("team-season-line")
      .html(
        `Season: <span class="team-season-label">${teamPageState.selectedSeason}</span>`,
      ),
  )
  .append($("<p>").addClass("team-overview").text("Team overview."));

/* Season dropdown */
const seasonControl = $("<div>").addClass("season-control");
const seasonLabel = $("<label>").attr("for", "season-select").text("Season");
const seasonSelect = $("<select>")
  .attr("id", "season-select")
  .addClass("season-select");

Object.keys(AVAILABLE_SEASONS).forEach((season) => {
  const option = $("<option>").attr("value", season).text(season);

  if (season === teamPageState.selectedSeason) {
    option.prop("selected", true);
  }

  seasonSelect.append(option);
});

seasonControl.append(seasonLabel, seasonSelect);

/* Content dropdown */
const contentControl = $("<div>").addClass("season-control");
const contentLabel = $("<label>")
  .attr("for", "content-select")
  .text("Category");
const contentSelect = $("<select>")
  .attr("id", "content-select")
  .addClass("season-select");

[
  { value: "squad", text: "Squad" },
  { value: "transfers", text: "Transfers" },
  { value: "staff", text: "Current Staff" },
].forEach((item) => {
  const option = $("<option>").attr("value", item.value).text(item.text);

  if (item.value === teamPageState.selectedContent) {
    option.prop("selected", true);
  }

  contentSelect.append(option);
});

contentControl.append(contentLabel, contentSelect);

$(teamHeader).append(crest, description, seasonControl, contentControl);

/* --- Squad Panel --- */
const squad = $("<section>")
  .addClass("team-panel squad")
  .append($("<h2>").text("Squad"));

const squadList = $("<div>").addClass("squad-list");
$(squad).append(squadList);

/* --- Transfers Panel --- */
const transfers = $("<section>")
  .addClass("team-panel transfers")
  .append($("<h2>").text("Transfers"));

const arrivalsContainer = $("<div>")
  .addClass("transfers-section")
  .append($("<h3>").text("Arrivals"))
  .append($("<div>").addClass("transfers-arrivals"));

const departuresContainer = $("<div>")
  .addClass("transfers-section")
  .append($("<h3>").text("Departures"))
  .append($("<div>").addClass("transfers-departures"));

const loanOut = $("<div>")
  .addClass("transfers-section")
  .append($("<h3>").text("Players on loan to a club"))
  .append($("<div>").addClass("transfers-loan-out"));

const loanIn = $("<div>")
  .addClass("transfers-section")
  .append($("<h3>").text("Players on loan from a club"))
  .append($("<div>").addClass("transfers-loan-in"));

$(transfers).append(arrivalsContainer, departuresContainer, loanOut, loanIn);

/* --- Staff Panel --- */
const staff = $("<section>")
  .addClass("team-panel staff")
  .append($("<h2>").text("Current Staff"));

function createStaffBlock(title, className) {
  return $("<div>")
    .addClass("staff-category")
    .append($("<h3>").text(title))
    .append($("<ul>").addClass(className));
}

staff.append(
  createStaffBlock("Current Staff", "staff-current"),
  createStaffBlock("Management Staff", "staff-management"),
  createStaffBlock("Board of Directors", "staff-board"),
);

$(middleColumn).append(teamHeader, squad, transfers, staff);

/* ================================================
   RIGHT COLUMN
================================================ */
const rightColumn = $("<aside>").addClass("team-side");

/* More Info */
const moreInfo = $("<section>")
  .addClass("team-panel more-info")
  .append($("<h2>").text("More Info"))
  .append($("<p>").addClass("info-address"))
  .append($("<p>").addClass("info-telephone"))
  .append($("<p>").addClass("info-founded"))
  .append($("<p>").addClass("info-website"));

/* Stadium */
const stadium = $("<section>")
  .addClass("team-panel stadium")
  .append($("<h2>").text("Stadium"))
  .append($("<img>").addClass("stadium-img"))
  .append($("<p>").addClass("stadium-name"))
  .append($("<p>").addClass("stadium-capacity"))
  .append($("<p>").addClass("stadium-opened"));

/* Honours */
const honours = $("<section>")
  .addClass("team-panel honours")
  .append($("<h2>").text("Honours"))
  .append($("<ul>").addClass("honours-list"));

/* Kits */
const kits = $("<section>")
  .addClass("team-panel kits")
  .append($("<h2>").text("Kits"));

const kitGallery = $("<div>").addClass("kit-gallery");

function createKitCard(title, frontClass, backClass) {
  return $("<div>")
    .addClass("kit-card")
    .append($("<h4>").text(title))
    .append($("<img>").addClass(frontClass))
    .append($("<img>").addClass(backClass));
}

kitGallery.append(
  createKitCard("Home Kit", "kit-home-front", "kit-home-behind"),
  createKitCard("Away Kit", "kit-away-front", "kit-away-behind"),
  createKitCard("Third Kit", "kit-third-front", "kit-third-behind"),
);

$(kits).append(kitGallery);

$(rightColumn).append(moreInfo, stadium, honours, kits);

/* ================================================
   APPEND PAGE
================================================ */
$(pageMain).append(leftColumn, middleColumn, rightColumn);
$("footer").before(pageMain);

/* ================================================
   FOOTER
================================================ */
$("footer").append(
  $("<p>").text("© 2025 Football Tribune. All rights reserved."),
);

/* ================================================
   HELPERS
================================================ */
function updateViewAllFixturesLink() {
  $("#view-all-fixtures-link").attr(
    "href",
    `../../view-all-fixtures.html?season=${encodeURIComponent(teamPageState.selectedSeason)}`,
  );
}

function renderTextList(
  selector,
  items,
  formatter,
  emptyText = "No data available.",
) {
  const container = $(selector).empty();

  if (!items || !items.length) {
    container.append($("<li>").text(emptyText));
    return;
  }

  items.forEach((item) => {
    container.append(formatter(item));
  });
}

function createPlayerCard(player, extraLabel, extraValue) {
  const card = $("<div>").addClass("transfers-card");

  const info = $("<div>")
    .addClass("player-info")
    .append(
      $("<h4>")
        .addClass("player-name")
        .text(player.name || "Unknown"),
    )
    .append(
      $("<p>")
        .addClass("player-pos")
        .html(`<strong>Pos:</strong> ${player.position || "—"}`),
    );

  if (extraLabel && extraValue) {
    info.append(
      $("<p>")
        .addClass("player-number")
        .html(`<strong>${extraLabel}:</strong> ${extraValue}`),
    );
  }

  card.append(info);

  card.append(
    $("<img>")
      .addClass("player-img")
      .attr("src", player.img || "")
      .attr("alt", player.name || "Player image"),
  );

  return card;
}

function updateMiddlePanelVisibility() {
  $(".squad, .transfers, .staff").hide();

  if (teamPageState.selectedContent === "squad") {
    $(".squad").show();
  } else if (teamPageState.selectedContent === "transfers") {
    $(".transfers").show();
  } else if (teamPageState.selectedContent === "staff") {
    $(".staff").show();
  }
}

function parseFixtureDate(dateString, timeString) {
  if (!dateString) return null;

  const cleanedDate = String(dateString)
    .replace(/^[A-Za-z]{3}\s/, "")
    .replace(/,/g, "");

  const safeTime = timeString || "00:00";
  const parsed = new Date(`${cleanedDate} ${safeTime}`);

  return Number.isNaN(parsed.getTime()) ? null : parsed;
}

function getTeamLeagueFixtures(data, teamName) {
  return Object.entries(data.matchdays || {}).flatMap(
    ([matchdayKey, matches]) =>
      Object.values(matches || {})
        .filter((match) => match.home === teamName || match.away === teamName)
        .map((match) => ({
          ...match,
          category: "Premier League",
          roundName: matchdayKey,
          kickoff: parseFixtureDate(match.date, match.time),
        })),
  );
}

function getTeamRoundFixtures(roundArray, teamName, categoryLabel) {
  return (roundArray || []).flatMap((roundObj) =>
    Object.entries(roundObj || {}).flatMap(([roundName, matches]) =>
      Object.values(matches || {})
        .filter((match) => match.home === teamName || match.away === teamName)
        .map((match) => ({
          ...match,
          roundName,
          category: categoryLabel,
          kickoff: parseFixtureDate(match.date, match.time),
        })),
    ),
  );
}

function getAllTeamFixtures(data, teamName) {
  const continental = data.continental || {};
  const international = data.international || {};

  return {
    matchdays: getTeamLeagueFixtures(data, teamName),

    cups: [
      ...getTeamRoundFixtures(data["fa cup"], teamName, "FA Cup"),
      ...getTeamRoundFixtures(data["efl cup"], teamName, "EFL Cup"),
      ...getTeamRoundFixtures(
        data["community shield"],
        teamName,
        "Community Shield",
      ),
    ],

    continental: [
      ...getTeamRoundFixtures(
        continental["uefa champions league"],
        teamName,
        "UEFA Champions League",
      ),
      ...getTeamRoundFixtures(
        continental["uefa europa league"],
        teamName,
        "UEFA Europa League",
      ),
      ...getTeamRoundFixtures(
        continental["uefa conference league"],
        teamName,
        "UEFA Conference League",
      ),
      ...getTeamRoundFixtures(
        continental["uefa super cup"],
        teamName,
        "UEFA Super Cup",
      ),
    ],

    international: [
      ...getTeamRoundFixtures(
        international["fifa club world cup"],
        teamName,
        "FIFA Club World Cup",
      ),
      ...getTeamRoundFixtures(
        international["fifa intercontinal cup"] ||
          international["fifa intercontinental cup"],
        teamName,
        "FIFA Intercontinental Cup",
      ),
    ],
  };
}

function renderSharedFixtureLists(fixtures) {
  const now = new Date();

  const sortByDate = (a, b) => {
    const aTime = a.kickoff ? a.kickoff.getTime() : Number.MAX_SAFE_INTEGER;
    const bTime = b.kickoff ? b.kickoff.getTime() : Number.MAX_SAFE_INTEGER;
    return aTime - bTime;
  };

  const getUpcoming = (list) =>
    (list || [])
      .filter(
        (match) => match.kickoff && match.kickoff.getTime() >= now.getTime(),
      )
      .sort(sortByDate)
      .slice(0, 5);

  const upcomingLeague = getUpcoming(fixtures.matchdays);
  const upcomingCups = getUpcoming(fixtures.cups);
  const upcomingContinental = getUpcoming(fixtures.continental);
  const upcomingInternational = getUpcoming(fixtures.international);

  renderTextList(
    ".fixture-md",
    upcomingLeague,
    (m) =>
      $("<li>").html(
        `<strong>${m.home} vs ${m.away}</strong><br>Matchday ${m.matchday || ""} • ${m.date || "—"}${m.time ? ` • ${m.time}` : ""}`,
      ),
    "No upcoming league fixtures available.",
  );

  renderTextList(
    ".fixture-cups",
    upcomingCups,
    (m) =>
      $("<li>").html(
        `${m.category}: <strong>${m.home} vs ${m.away}</strong><br>${m.roundName || ""} • ${m.date || "—"}`,
      ),
    "No upcoming cup fixtures available.",
  );

  renderTextList(
    ".fixture-continental",
    upcomingContinental,
    (m) =>
      $("<li>").html(
        `${m.category}: <strong>${m.home} vs ${m.away}</strong><br>${m.roundName || ""} • ${m.date || "—"}`,
      ),
    "No upcoming continental fixtures available.",
  );

  renderTextList(
    ".fixture-international",
    upcomingInternational,
    (m) =>
      $("<li>").html(
        `${m.category}: <strong>${m.home} vs ${m.away}</strong><br>${m.roundName || ""} • ${m.date || "—"}`,
      ),
    "No upcoming international fixtures available.",
  );
}

function buildNationalityText(player) {
  if (player["secondary nationality"]) {
    return `${player.nationality} / ${player["secondary nationality"]}`;
  }

  return player.nationality || "—";
}

function createSquadHoverDetails(player) {
  const details = $("<div>").addClass("player-hover-details");

  const detailItems = [
    { label: "Age", value: player.age ?? "—" },
    { label: "Nationality", value: buildNationalityText(player) },
    { label: "Date of birth", value: player["date of birth"] || "—" },
    { label: "Joined", value: player.joined || "—" },
    { label: "Contract", value: player.contract || "—" },
    { label: "Market value", value: player["market value"] || "—" },
  ];

  detailItems.forEach((item) => {
    details.append(
      $("<p>")
        .addClass("player-hover-line")
        .html(`<strong>${item.label}:</strong> ${item.value}`),
    );
  });

  return details;
}

function renderSquad(players) {
  const container = $(".squad-list").empty();

  if (!players || !players.length) {
    container.append(
      $("<p>").addClass("empty-state").text("No squad available."),
    );
    return;
  }

  const squadGrid = $("<div>").addClass("squad-grid");

  const sortedPlayers = [...players].sort((a, b) => {
    const aNumber = Number.isFinite(Number(a.number)) ? Number(a.number) : 999;
    const bNumber = Number.isFinite(Number(b.number)) ? Number(b.number) : 999;
    return aNumber - bNumber;
  });

  sortedPlayers.forEach((player) => {
    const card = $("<a>")
      .addClass("squad-card squad-card-link")
      .attr("href", player.link || "#")
      .attr("title", player.name || "Player page");

    const info = $("<div>")
      .addClass("player-info")
      .append(
        $("<h4>")
          .addClass("player-name")
          .text(player.name || "Unknown"),
      )
      .append(
        $("<p>")
          .addClass("player-pos")
          .html(`<strong>Pos:</strong> ${player.position || "—"}`),
      )
      .append(
        $("<p>")
          .addClass("player-number")
          .html(`<strong>#</strong> ${player.number ?? "—"}`),
      );

    const image = $("<img>")
      .addClass("player-img")
      .attr("src", player.img || "")
      .attr("alt", player.name || "Player image");

    card.append(info, image, createSquadHoverDetails(player));
    squadGrid.append(card);
  });

  container.append(squadGrid);
}

function createTransferHoverDetails(player, extraLabel, extraValue) {
  const details = $("<div>").addClass("player-hover-details");

  const nationalityText = player["secondary nationality"]
    ? `${player.nationality || "—"} / ${player["secondary nationality"]}`
    : player.nationality || "—";

  const detailItems = [
    { label: "Age", value: player.age ?? "—" },
    { label: "Nationality", value: nationalityText },
    { label: extraLabel, value: extraValue || "—" },
    { label: "Market value", value: player["market value"] || "—" },
    { label: "Fee", value: player.fee || "—" },
    { label: "Transfer type", value: player["transfer type"] || "—" },
  ];

  detailItems.forEach((item) => {
    details.append(
      $("<p>")
        .addClass("player-hover-line")
        .html(`<strong>${item.label}:</strong> ${item.value}`),
    );
  });

  return details;
}

function createTransferCard(player, extraLabel, extraValue) {
  const card = $("<a>")
    .addClass("transfers-card transfer-card-link")
    .attr("href", player.link || "#")
    .attr("title", player.name || "Player page");

  const info = $("<div>")
    .addClass("player-info")
    .append(
      $("<h4>")
        .addClass("player-name")
        .text(player.name || "Unknown"),
    )
    .append(
      $("<p>")
        .addClass("player-pos")
        .html(`<strong>Pos:</strong> ${player.position || "—"}`),
    );

  if (extraLabel && extraValue) {
    info.append(
      $("<p>")
        .addClass("player-number")
        .html(`<strong>${extraLabel}:</strong> ${extraValue}`),
    );
  }

  const image = $("<img>")
    .addClass("player-img")
    .attr("src", player.img || "")
    .attr("alt", player.name || "Player image");

  card.append(
    info,
    image,
    createTransferHoverDetails(player, extraLabel, extraValue),
  );

  return card;
}

function renderTransfers(team) {
  const arrivals = $(".transfers-arrivals").empty();
  const departures = $(".transfers-departures").empty();
  const loanOutContainer = $(".transfers-loan-out").empty();
  const loanInContainer = $(".transfers-loan-in").empty();

  const arrivalList = team.arrivals || [];
  const departureList = team.departures || [];
  const loanOutList = team["on loan to"] || [];
  const loanInList = team["loaned from"] || [];

  if (!arrivalList.length) {
    arrivals.append(
      $("<p>").addClass("empty-state").text("No arrivals listed."),
    );
  } else {
    arrivalList.forEach((player) => {
      arrivals.append(
        createTransferCard(player, "Joined from", player["joined from"] || "—"),
      );
    });
  }

  if (!departureList.length) {
    departures.append(
      $("<p>").addClass("empty-state").text("No departures listed."),
    );
  } else {
    departureList.forEach((player) => {
      departures.append(
        createTransferCard(player, "Left to", player["joined to"] || "—"),
      );
    });
  }

  if (!loanOutList.length) {
    loanOutContainer.append(
      $("<p>").addClass("empty-state").text("No outgoing loans listed."),
    );
  } else {
    loanOutList.forEach((player) => {
      loanOutContainer.append(
        createTransferCard(player, "Loaned to", player["loaned to"] || "—"),
      );
    });
  }

  if (!loanInList.length) {
    loanInContainer.append(
      $("<p>").addClass("empty-state").text("No incoming loans listed."),
    );
  } else {
    loanInList.forEach((player) => {
      loanInContainer.append(
        createTransferCard(player, "Loaned from", player["loaned from"] || "—"),
      );
    });
  }
}

function normalizeStaffList(list) {
  if (!list || !list.length) {
    return [];
  }

  return list.map((item) => ({
    img: item.img || "",
    name: item.name || "Unknown",
    position: item.position || "",
    age: item.age ?? "—",
    nationality: item.nationality || "—",
    secondaryNationality: item["secondary nationality"] || "",
    lastClub: item["last club"] || "",
    appointed: item.appointed || "",
    contractExpires: item["contract expires"] || "",
  }));
}

function createStaffCard(member) {
  const card = $("<div>").addClass("transfers-card");

  const info = $("<div>")
    .addClass("player-info")
    .append($("<h4>").addClass("player-name").text(member.name))
    .append(
      $("<p>")
        .addClass("player-pos")
        .html(`<strong>Position:</strong> ${member.position || "—"}`),
    )
    .append(
      $("<p>")
        .addClass("player-number")
        .html(`<strong>Age:</strong> ${member.age}`),
    )
    .append(
      $("<p>")
        .addClass("player-number")
        .html(
          `<strong>Nationality:</strong> ${
            member.secondaryNationality
              ? `${member.nationality} / ${member.secondaryNationality}`
              : member.nationality
          }`,
        ),
    );

  if (member.lastClub) {
    info.append(
      $("<p>")
        .addClass("player-number")
        .html(`<strong>Last club:</strong> ${member.lastClub}`),
    );
  }

  if (member.appointed) {
    info.append(
      $("<p>")
        .addClass("player-number")
        .html(`<strong>Appointed:</strong> ${member.appointed}`),
    );
  }

  if (member.contractExpires) {
    info.append(
      $("<p>")
        .addClass("player-number")
        .html(`<strong>Contract expires:</strong> ${member.contractExpires}`),
    );
  }

  card.append(info);

  if (member.img) {
    card.append(
      $("<img>")
        .addClass("player-img")
        .attr("src", member.img)
        .attr("alt", `${member.name} image`),
    );
  }

  return card;
}

function renderStaff(team) {
  const currentStaff = $(".staff-current").empty();
  const managementStaff = $(".staff-management").empty();
  const boardStaff = $(".staff-board").empty();

  const currentList = normalizeStaffList(team["current staff"]);
  const managementList = normalizeStaffList(team["management staff"]);
  const boardList = normalizeStaffList(team["board of directors"]);

  if (!currentList.length) {
    currentStaff.append($("<li>").text("No current staff listed."));
  } else {
    currentList.forEach((member) => {
      currentStaff.append($("<li>").append(createStaffCard(member)));
    });
  }

  if (!managementList.length) {
    managementStaff.append($("<li>").text("No management staff listed."));
  } else {
    managementList.forEach((member) => {
      managementStaff.append($("<li>").append(createStaffCard(member)));
    });
  }

  if (!boardList.length) {
    boardStaff.append($("<li>").text("No board members listed."));
  } else {
    boardList.forEach((member) => {
      boardStaff.append($("<li>").append(createStaffCard(member)));
    });
  }
}

function renderMoreInfo(team) {
  $(".team-crest")
    .attr("src", team.crest || "")
    .attr("alt", `${team.name || "Team"} crest`);

  $(".team-description h1").text(team.name || "Team");
  $(".team-overview").text(team.overview || "");
  $(".team-season-label").text(teamPageState.selectedSeason);

  $(".info-address").html(`<strong>Address:</strong> ${team.address || "—"}`);
  $(".info-telephone").html(
    `<strong>Telephone:</strong> ${team.telephone || "—"}`,
  );
  $(".info-founded").html(`<strong>Founded:</strong> ${team.founded || "—"}`);

  if (team.website) {
    $(".info-website").html(
      `<a href="${team.website}" target="_blank" rel="noopener noreferrer">Official Website</a>`,
    );
  } else {
    $(".info-website").empty();
  }

  const stadiumData = team.stadium || {};

  $(".stadium-img")
    .attr("src", stadiumData.stadiumImage || "")
    .attr("alt", `${team.name || "Team"} stadium`);

  $(".stadium-name").html(`<strong>Name:</strong> ${stadiumData.name || "—"}`);
  $(".stadium-capacity").html(
    `<strong>Capacity:</strong> ${stadiumData.capacity || "—"}`,
  );
  $(".stadium-opened").html(
    `<strong>Opened:</strong> ${stadiumData.yearBuilt || "—"}`,
  );
}

function renderHonours(team) {
  const honoursList = $(".honours-list").empty();
  const honoursData = team.honours || [];

  if (!honoursData.length) {
    honoursList.append($("<li>").text("No honours available."));
    return;
  }

  honoursData.forEach((honour) => {
    honoursList.append(
      $("<li>").html(
        `<strong>${honour.name || "Honour"}</strong> — ${honour.amount ?? "—"} (${honour.years || "—"})`,
      ),
    );
  });
}

function renderKits(team) {
  const kitsData = team.kits || [];

  const homeKit = kitsData[0] || {};
  const awayKit = kitsData[1] || {};
  const thirdKit = kitsData[2] || {};

  $(".kit-home-front")
    .attr("src", homeKit["home front"] || "")
    .attr("alt", `${team.name || "Team"} home kit front`);
  $(".kit-home-behind")
    .attr("src", homeKit["home behind"] || "")
    .attr("alt", `${team.name || "Team"} home kit back`);

  $(".kit-away-front")
    .attr("src", awayKit["away front"] || "")
    .attr("alt", `${team.name || "Team"} away kit front`);
  $(".kit-away-behind")
    .attr("src", awayKit["away behind"] || "")
    .attr("alt", `${team.name || "Team"} away kit back`);

  $(".kit-third-front")
    .attr("src", thirdKit["third front"] || "")
    .attr("alt", `${team.name || "Team"} third kit front`);
  $(".kit-third-behind")
    .attr("src", thirdKit["third behind"] || "")
    .attr("alt", `${team.name || "Team"} third kit back`);
}

function renderErrorState(message) {
  $(
    ".fixture-md, .fixture-cups, .fixture-continental, .fixture-international",
  ).empty();
  $(
    ".fixture-md, .fixture-cups, .fixture-continental, .fixture-international",
  ).each(function () {
    $(this).append($("<li>").text(message));
  });

  $(".squad-list")
    .empty()
    .append($("<p>").addClass("empty-state").text(message));
  $(
    ".transfers-arrivals, .transfers-departures, .transfers-loan-out, .transfers-loan-in",
  )
    .empty()
    .append($("<p>").addClass("empty-state").text(message));
  $(".staff-current, .staff-management, .staff-board")
    .empty()
    .append($("<li>").text(message));
  $(".honours-list").empty().append($("<li>").text(message));
}

/* ================================================
   DATA LOADING
================================================ */
function loadTeamData() {
  const seasonConfig = AVAILABLE_SEASONS[teamPageState.selectedSeason];

  if (!seasonConfig?.team || !seasonConfig?.fixtures) {
    console.error(
      "No data files found for season:",
      teamPageState.selectedSeason,
    );
    renderErrorState("Season data not found.");
    return;
  }

  $.when($.getJSON(seasonConfig.team), $.getJSON(seasonConfig.fixtures))
    .done(function (teamResponse, fixtureResponse) {
      const teamData = teamResponse[0];
      const fixtureData = fixtureResponse[0];
      const team = teamData?.team?.[0];

      if (!team) {
        console.error("No team data found in file:", seasonConfig.team);
        renderErrorState("No team data found.");
        return;
      }

      const sharedFixtures = getAllTeamFixtures(fixtureData, TEAM_NAME);

      renderMoreInfo(team);
      renderSharedFixtureLists(sharedFixtures);
      renderSquad(team.squad || []);
      renderTransfers(team);
      renderStaff(team);
      renderHonours(team);
      renderKits(team);
      updateViewAllFixturesLink();
      updateMiddlePanelVisibility();
    })
    .fail(function (status, err) {
      console.error("Failed to load team or fixtures JSON:", status, err);
      renderErrorState("Error loading team data. Please try again later.");
    });
}

/* ================================================
   EVENTS + INIT
================================================ */
$("#season-select").on("change", function () {
  teamPageState.selectedSeason = $(this).val();
  loadTeamData();
});

$("#content-select").on("change", function () {
  teamPageState.selectedContent = $(this).val();
  updateMiddlePanelVisibility();
});

updateMiddlePanelVisibility();
loadTeamData();
