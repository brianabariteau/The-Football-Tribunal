"use strict";

// ! Header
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

// ! Main Portion
const middle = $("<main>").addClass("team-layout");

// Left Column
const leftColumn = $("<aside>").addClass("fixtures-column");
const fixtures = $("<section>").addClass("fixtures-section");
const fixtureTitle = $("<h2>").text("Fixtures");

const matchdays = $("<div>").addClass("fixture-category");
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
$(leftColumn).append(fixtures);

// Middle Column
const team = $("<section>").addClass("team-main");

const teamHeader = $("<div>").addClass("team-header");
const crest = $("<img>").addClass("team-crest").attr("src", "").attr("alt", "");
const description = $("<div>").add("team-description");
const teamName = $("<h1>").text("");
const overview = $("<p>").text("");
$(description).append(teamName, overview);

const squad = $("<section>").addClass("team-panel squad");
const squadTitle = $("<h2>").text("Squad");
const squadList = $("<div>").addClass("squad-list");
$(squad).append(squadTitle, squadList);

const transfers = $("<section>").addClass("team-panel transfers");
const transfersTitle = $("<h2>").text("Transfers");

const arrivals = $("<div>").addClass("transfer-section");
const arrivalsTitle = $("<h3>").text("Arrivals");
const arrivalsList = $("<ul>").addClass("transfers-in");
$(arrivals).append(arrivalsTitle, arrivalsList);

$(transfers).append(transfersTitle, arrivals);

$(team).append(teamHeader, description, squad);

// Right Column

$("footer").before(middle);

// ! Footer
const footer = $("<p>").text("© 2025 Football Tribune. All rights reserved.");

$("footer").append(footer);
