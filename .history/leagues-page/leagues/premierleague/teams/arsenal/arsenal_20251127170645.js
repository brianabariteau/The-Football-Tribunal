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
      .addClass("logo-img")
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
  createFixtureBlock("International", "fixture-international")
);

leftColumn.append(fixtures);
/*const matchdays = $("<div>").addClass("fixture-category");
const MatchdaysTitle = $("<h3>").text("Matchdays");
const MatchdaysList = $("<ul>").addClass("fixture-md");
$(matchdays).append(MatchdaysTitle, MatchdaysList);

const cups = $("<div>").addClass("fixture-category");
const cupsTitle = $("<h3>").text("Cups");
const cupsList = $("<ul>").addClass("fixture-cups");
$(cups).append(cupsTitle, cupsList);

const continental = $("<div>").addClass("fixture-category");
const continentalTitle = $("<h3>").text("Continental");
const continentalList = $("<ul>").addClass("fixture-continental");
$(continental).append(continentalTitle, continentalList);

const international = $("<div>").addClass("fixture-category");
const internationalTitle = $("<h3>").text("International");
const internationalList = $("<ul>").addClass("fixture-international");
$(international).append(internationalTitle, internationalList);
$(fixtures).append(fixtureTitle, matchdays, cups, continental, international);
$(leftColumn).append(fixtures);*/

// Middle Column
const middleColumn = $("<section>").addClass("team-main");

const teamHeader = $("<div>").addClass("team-header");
const crest = $("<img>").addClass("team-crest").attr("src", "").attr("alt", "");
const description = $("<div>").add("team-description");
const teamName = $("<h1>").text("");
const overview = $("<p>").text("");
$(description).append(teamName, overview);

// Squad
const squad = $("<section>").addClass("team-panel squad");
const squadTitle = $("<h2>").text("Squad");
const squadList = $("<div>").addClass("squad-list");
$(squad).append(squadTitle, squadList);

// Transfers
const transfers = $("<section>").addClass("team-panel transfers");
const transfersTitle = $("<h2>").text("Transfers");

const arrivals = $("<div>").addClass("transfer-section");
const arrivalsTitle = $("<h3>").text("Arrivals");
const arrivalsList = $("<ul>").addClass("transfers-in");
$(arrivals).append(arrivalsTitle, arrivalsList);

const departures = $("<div>").addClass("transfer-section");
const departuresTitle = $("<h3>").text("Departures");
const departuresList = $("<ul>").addClass("transfers-out");
$(departures).append(departuresTitle, departuresList);

const loansOut = $("<div>").addClass("transfer-section");
const loansOutTitle = $("<h3>").text("Loans Out");
const loansOutList = $("<ul>").addClass("loans-out");
$(loansOut).append(loansOutTitle, loansOutList);

const loansIn = $("<div>").addClass("transfer-section");
const loansInTitle = $("<h3>").text("Loans In");
const loansInList = $("<ul>").addClass("loans-in");
$(loansIn).append(loansInTitle, loansInList);
$(transfers).append(transfersTitle, arrivals, departures, loansIn, loansOut);

// Staff
const staff = $("<section>").addClass("team-panel staff");
const staffTitle = $("<h2>").text("Staff");

const coachingStaff = $("<div>").addClass("staff-category");
const coachingTitle = $("<h3>").text("Coaching Staff");
const coachingList = $("<ul>").addClass("staff-coaching");
$(coachingStaff).append(coachingTitle, coachingList);

const technicalStaff = $("<div>").addClass("staff-category");
const technicalTitle = $("<h3>").text("Technical Staff");
const technicalList = $("<ul>").addClass("staff-technical");
$(technicalStaff).append(technicalTitle, technicalList);

const boardStaff = $("<div>").addClass("staff-category");
const boardTitle = $("<h3>").text("Board");
const boardList = $("<ul>").addClass("staff-coaching");
$(boardStaff).append(boardTitle, boardList);
$(staff).append(coachingStaff, technicalStaff, boardStaff);

$(middleColumn).append(teamHeader, description, squad, transfers, staff);

// Right Column
const rightColumn = $("<aside>").addClass("team-side");

// More Info
const moreInfo = $("<section>").addClass("team-panel more-info");
const infoTitle = $("<h2>").text("More Info");
const address = $("<p>").text("");
const telephone = $("<p>").text("");
const founded = $("<p>").text("");
const website = $("<p>").text("");
$(moreInfo).append(infoTitle, address, telephone, founded, website);

// Stadium
const stadium = $("<section>").addClass("team-panel stadium");
const stadiumTitle = $("<h2>").text("Stadium");
const stadiumName = $("<p>").text("");
const capacity = $("<p>").text("");
$(stadium).append(stadiumTitle, stadiumName, capacity);

// Honours
const honours = $("<section>").addClass("team-panel honours");
const honoursTitle = $("<h2>").text("Honours");
const honoursList = $("<ul>").addClass("honours-list");
$(honours).append(honoursTitle, honoursList);

// Kits
const kits = $("<section>").addClass("team-panel kits");
const kitsTitle = $("<h2>").text("Kits");

const kitGallery = $("<div>").addClass("kit-gallery");

const homeKit = $("<div>").addClass("kit-card");
const homeTitle = $("<h4>").text("Home Kit");
const homeImg = $("<img>").attr("src", "").attr("alt", "Home Kit");
$(homeKit).append(homeTitle, homeImg);

const awayKit = $("<div>").addClass("kit-card");
const awayTitle = $("<h4>").text("Away Kit");
const awayImg = $("<img>").attr("src", "").attr("alt", "Away Kit");
$(awayKit).append(awayTitle, awayImg);

const thirdKit = $("<div>").addClass("kit-card");
const thirdTitle = $("<h4>").text("Home Kit");
const thirdImg = $("<img>").attr("src", "").attr("alt", "Home Kit");
$(thirdKit).append(thirdTitle, thirdImg);
$(kitGallery).append(homeKit, awayKit, thirdKit);
$(kits).append(kitsTitle, kitGallery);

$(rightColumn).append(moreInfo, stadium, honours, kits);

$(middle).append(leftColumn, middleColumn, rightColumn);

$("footer").before(middle);

// ! Footer
const footer = $("<p>").text("© 2025 Football Tribune. All rights reserved.");

$("footer").append(footer);
