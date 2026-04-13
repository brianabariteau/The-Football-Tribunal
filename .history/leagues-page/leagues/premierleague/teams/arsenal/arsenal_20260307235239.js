"use strict";

/* ================================================
   HEADER
================================================ */
const logo = $("<h1>").addClass("logo");
const logoLink = $("<a>")
  .attr("href", "../../../../../main-page/index.html")
  .append(
    $("<img>")
      .attr("src", "../../../../../assets/Vintage Soccer Tribune Emblem.png")
      .attr("alt", "The Football Tribunal")
      .addClass("logo-img"),
  );

const logoText = $("<span>").text("The Football Tribunal");

$(logo).append(logoLink, logoText);

const navHeader = $("<nav>");
const navList = $("<ul>").addClass("nav-links");

const navItems = [
  { text: "Home", href: "../../../../../main-page/index.html", active: true },
  { text: "Leagues", href: "../../../../leagues.html" },
  { text: "News", href: "../../../../../news-page/news.html" },
  { text: "Info", href: "../../../../../info-page/info.html" },
  { text: "Shop", href: "../../../../../sshop-page/shop.html" },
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

/* ================================================
   MAIN LAYOUT GRID
================================================ */
const middle = $("<main>").addClass("team-layout");

/* ================================================
   LEFT COLUMN — FIXTURES
================================================ */
const leftColumn = $("<aside>").addClass("fixtures-column");

const fixtures = $("<section>")
  .addClass("fixtures-section")
  .append($("<h2>").text("Fixtures"));

// Helper to build fixture category
function createFixtureBlock(title, className) {
  return $("<div>")
    .addClass("fixture-category")
    .append($("<h3>").text(title))
    .append($("<ul>").addClass(className));
}

fixtures.append(
  createFixtureBlock("Matchdays", "fixture-md"),
  createFixtureBlock("Cups", "fixture-cups"),
  createFixtureBlock("Continental", "fixture-continental"),
  createFixtureBlock("International", "fixture-international"),
);

leftColumn.append(fixtures);

/* ================================================
   MIDDLE COLUMN
================================================ */
const middleColumn = $("<section>").addClass("team-main");

/* --- Team Header --- */
const teamHeader = $("<div>").addClass("team-header");

const crest = $("<img>").addClass("team-crest").attr("src", "").attr("alt", "");

const description = $("<div>")
  .addClass("team-description")
  .append($("<h1>").text("TeamName"))
  .append($("<p>").text("TeamOverview"));
$(teamHeader).append(crest, description);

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

// Arrivals section
const arrivalsContainer = $("<div>")
  .addClass("transfers-section")
  .append($("<h3>").text("Arrivals"))
  .append($("<div>").addClass("transfers-arrivals"));

$(transfers).append(arrivalsContainer);

// Departures section
const departuresContainer = $("<div>")
  .addClass("transfers-section")
  .append($("<h3>").text("Departures"))
  .append($("<div>").addClass("transfers-departures"));

$(transfers).append(departuresContainer);

// Loan Out section
const loanOut = $("<div>")
  .addClass("transfers-section")
  .append($("<h3>").text("Players on loan to a club"))
  .append($("<div>").addClass("transfers-loan-out"));

$(transfers).append(loanOut);

// Loan In section
const loanIn = $("<div>")
  .addClass("transfers-section")
  .append($("<h3>").text("Players on loan from a club"))
  .append($("<div>").addClass("transfers-loan-in"));

$(transfers).append(loanIn);

/* --- Staff Panel --- */
const staff = $("<section>")
  .addClass("team-panel staff")
  .append($("<h2>").text("Staff"));

function createStaffBlock(title, className) {
  return $("<div>")
    .addClass("staff-category")
    .append($("<h3>").text(title))
    .append($("<ul>").addClass(className));
}

staff.append(
  createStaffBlock("Coaching Staff", "staff-coaching"),
  createStaffBlock("Technical Staff", "staff-technical"),
  createStaffBlock("Board", "staff-board"),
);

/* Attach middle panels */
$(middleColumn).append(teamHeader, squad, transfers, staff);

/* ================================================
   RIGHT COLUMN
================================================ */
const rightColumn = $("<aside>").addClass("team-side");

/* --- More Info --- */
const moreInfo = $("<section>")
  .addClass("team-panel more-info")
  .append($("<h2>").text("More Info"))
  .append($("<p>").addClass("info-address"))
  .append($("<p>").addClass("info-telephone"))
  .append($("<p>").addClass("info-founded"))
  .append($("<p>").addClass("info-website"));

/* --- Stadium --- */
const stadium = $("<section>")
  .addClass("team-panel stadium")
  .append($("<h2>").text("Stadium"))
  .append($("<img>").addClass("stadium-img"))
  .append($("<p>").addClass("stadium-name"))
  .append($("<p>").addClass("stadium-capacity"))
  .append($("<p>").addClass("stadium-opened"));

/* --- Honours --- */
const honours = $("<section>")
  .addClass("team-panel honours")
  .append($("<h2>").text("Honours"))
  .append($("<ul>").addClass("honours-list"));

/* --- Kits --- */
const kits = $("<section>")
  .addClass("team-panel kits")
  .append($("<h2>").text("Kits"));

const kitGallery = $("<div>").addClass("kit-gallery");

function createKitCard(title, className, className2) {
  return $("<div>")
    .addClass("kit-card")
    .append($("<h4>").text(title))
    .append($("<img>").addClass(className))
    .append($("<img>").addClass(className2));
}

kitGallery.append(
  createKitCard("Home Kit", "kit-home-front", "kit-home-behind"),
  createKitCard("Away Kit", "kit-away-front", "kit-away-behind"),
  createKitCard("Third Kit", "kit-third-front", "kit-third-behind"),
);

$(kits).append(kitGallery);

/* Attach right panels */
$(rightColumn).append(moreInfo, stadium, honours, kits);

/* ================================================
   APPEND ALL COLUMNS TO MAIN
================================================ */
$(middle).append(leftColumn, middleColumn, rightColumn);
$("footer").before(middle);

/* ================================================
   FOOTER
================================================ */
$("footer").append(
  $("<p>").text("© 2025 Football Tribune. All rights reserved."),
);

// ================================================
// JSON LOADING – Arsenal data
// ================================================

// adjust the path to where your JSON actually lives
$.getJSON("./arsenal.json")
  .done(function (data) {
    const team = data.team[0];
    // ---------- Header block in middle column ----------
    $(".team-crest")
      .attr("src", team.crest)
      .attr("alt", team.name + " crest");

    $(".team-description h1").text(team.name);
    $(".team-description p").text(team.overview);

    // ---------- Fixtures (left column) ----------
    const fixtures = team.fixtures || {};

    const fillFixtureList = function (selector, items, formatter) {
      const ul = $(selector).empty();
      if (!items || !items.length) {
        ul.append($("<li>").text("No fixtures available."));
        return;
      }
      items.forEach((match) => ul.append(formatter(match)));
    };

    fillFixtureList(".fixture-md", fixtures.matchdays, (m) =>
      $("<li>").html(`<strong>${m.opponent}</strong> — ${m.date} (${m.venue})`),
    );

    fillFixtureList(".fixture-cups", fixtures.cups, (m) =>
      $("<li>").html(
        `${m.competition}: <strong>${m.opponent}</strong> — ${m.date}`,
      ),
    );

    fillFixtureList(".fixture-continental", fixtures.continental, (m) =>
      $("<li>").html(
        `${m.competition}: <strong>${m.opponent}</strong> — ${m.date}`,
      ),
    );

    fillFixtureList(".fixture-international", fixtures.international, (m) =>
      $("<li>").html(
        `${m.competition}: <strong>${m.opponent}</strong> — ${m.date}`,
      ),
    );

    // ---------- Squad ----------
    const squadGrid = $("<div>").addClass("squad-grid");
    $(".squad-list").empty().append(squadGrid);

    team.squad.forEach((player) => {
      const card = $("<div>").addClass("squad-card");

      card.append(
        $("<div>")
          .addClass("player-info")
          .append($("<h4>").addClass("player-name").text(player.name))
          .append(
            $("<p>")
              .addClass("player-pos")
              .html(`<strong>Pos:</strong> ${player.position}`),
          )
          .append(
            $("<p>")
              .addClass("player-number")
              .html(`<strong>#</strong> ${player.number}`),
          ),
      );
      card.append(
        $("<img>")
          .addClass("player-img")
          .attr("src", player.img)
          .attr("alt", player.name),
      );

      squadGrid.append(card);
    });

    // ---------- Transfers ----------
    // Arrivals
    const arrivals = $(".transfers-arrivals").empty();

    team.arrivals.forEach((player) => {
      const card = $("<div>").addClass("transfers-card");

      card.append(
        $("<div>")
          .addClass("player-info")
          .append($("<h4>").addClass("player-name").text(player.name))
          .append(
            $("<p>")
              .addClass("player-pos")
              .html(`<strong>Pos:</strong> ${player.position}`),
          )
          .append(
            $("<p>")
              .addClass("player-number")
              .html(`<strong>Joined from:</strong> ${player["joined from"]}`),
          ),
      );
      card.append(
        $("<img>")
          .addClass("player-img")
          .attr("src", player.img)
          .attr("alt", player.name),
      );

      $(arrivals).append(card);
    });

    // Departures
    const departures = $(".transfers-departures").empty();

    team.departures.forEach((player) => {
      const card = $("<div>").addClass("transfers-card");

      card.append(
        $("<div>")
          .addClass("player-info")
          .append($("<h4>").addClass("player-name").text(player.name))
          .append(
            $("<p>")
              .addClass("player-pos")
              .html(`<strong>Pos:</strong> ${player.position}`),
          )
          .append(
            $("<p>")
              .addClass("player-number")
              .html(`<strong>Left to:</strong> ${player["joined to"]}`),
          ),
      );
      card.append(
        $("<img>")
          .addClass("player-img")
          .attr("src", player.img)
          .attr("alt", player.name),
      );

      $(departures).append(card);
    });

    // On loan to
    const loanTo = $(".transfers-loan-out").empty();

    team["on loan to"].forEach((player) => {
      const card = $("<div>").addClass("transfers-card");

      card.append(
        $("<div>")
          .addClass("player-info")
          .append($("<h4>").addClass("player-name").text(player.name))
          .append(
            $("<p>")
              .addClass("player-pos")
              .html(`<strong>Pos:</strong> ${player.position}`),
          )
          .append(
            $("<p>")
              .addClass("player-number")
              .html(`<strong>On loan to:</strong> ${player["loaned to"]}`),
          ),
      );
      card.append(
        $("<img>")
          .addClass("player-img")
          .attr("src", player.img)
          .attr("alt", player.name),
      );

      $(loanTo).append(card);
    });

    // On loan from
    const loanFrom = $(".transfers-loan-in").empty();

    team["loaned from"].forEach((player) => {
      const card = $("<div>").addClass("transfers-card");

      card.append(
        $("<div>")
          .addClass("player-info")
          .append($("<h4>").addClass("player-name").text(player.name))
          .append(
            $("<p>")
              .addClass("player-pos")
              .html(`<strong>Pos:</strong> ${player.position}`),
          )
          .append(
            $("<p>")
              .addClass("player-number")
              .html(`<strong>On loan from:</strong> ${player["loaned from"]}`),
          ),
      );
      card.append(
        $("<img>")
          .addClass("player-img")
          .attr("src", player.img)
          .attr("alt", player.name),
      );

      $(loanFrom).append(card);
    });

    // ---------- Staff ----------

    // ---------- More Info (right column) ----------
    $(".info-address").html(`<strong>Address:</strong> ${team.address || ""}`);
    $(".info-telephone").html(
      `<strong>Telephone:</strong> ${team.telephone || ""}`,
    );
    $(".info-founded").html(`<strong>Founded:</strong> ${team.founded || ""}`);

    const websiteText = team.website || "";
    $(".info-website")
      .html(`<strong>Website:</strong>`)
      .html(
        websiteText
          ? `<a href="${websiteText}" target="_blank">Official Website</a>`
          : "",
      );

    // ---------- Stadium ----------
    $(".stadium-img")
      .attr("src", team.stadium.stadiumImage || "")
      .attr("alt", `${team.name} Stadium`);
    $(".stadium-name").html(
      `<strong>Name:</strong> ${team.stadium.name || ""}`,
    );
    $(".stadium-capacity").html(
      `<strong>Capacity:</strong> ${team.stadium.capacity || ""}`,
    );
    $(".stadium-opened").html(
      `<strong>Opened:</strong> ${team.stadium.yearBuilt || ""}`,
    );

    // ---------- Honours ----------
    const honoursList = $(".honours-list").empty();
    team.honours.forEach((h) => {
      honoursList.append(
        $("<li>").html(`<strong>${h.name}</strong> — ${h.amount} (${h.years})`),
      );
    });

    // ---------- Kits ----------
    if (team.kits) {
      $(".kit-home-front")
        .attr("src", team.kits[0]["home front"])
        .attr("alt", team.name + " home kit front");
      $(".kit-home-behind")
        .attr("src", team.kits[0]["home behind"])
        .attr("alt", team.name + " home kit behind");
      $(".kit-away-front")
        .attr("src", team.kits[1]["away front"])
        .attr("alt", team.name + " away kit");
      $(".kit-away-behind")
        .attr("src", team.kits[1]["away behind"])
        .attr("alt", team.name + " away kit behind");
      $(".kit-third-front")
        .attr("src", team.kits[2]["third front"])
        .attr("alt", team.name + " third kit");
      $(".kit-third-behind")
        .attr("src", team.kits[2]["third behind"])
        .attr("alt", team.name + " third kit behind");
    }
  })
  .fail(function (status, err) {
    console.error("Failed to load team JSON:", status, err);
    // Optional: show a friendly error in the main area
    $(".team-main").prepend(
      $("<p>").text("Error loading team data. Please try again later."),
    );
  });
