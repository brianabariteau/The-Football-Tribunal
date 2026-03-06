"use strict";

// ! Header
const logo = $("<h1>").addClass("logo");
const logoLink = $("<a>")
  .attr("href", "./index.html")
  .append(
    $("<img>")
      .attr("src", "../assets/Vintage Soccer Tribune Emblem.png")
      .attr("alt", "The Football Tribunal")
      .addClass("logo-img")
  );

const logoText = $("<span>").text("The Football Tribunal");

$(logo).append(logoLink, logoText);

const navHeader = $("<nav>");
const navList = $("<ul>").addClass("nav-links");

const navItems = [
  { text: "Home", href: "./index.html", active: true },
  { text: "Leagues", href: "../leagues-page/leagues.html" },
  { text: "News", href: "../news-page/news.html" },
  { text: "Info", href: "../info-page/info.html" },
  { text: "Shop", href: "../shop-page/shop.html" },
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
const mainContainer = $("<div>").addClass("container");

// * Left Sidebar
const leftSide = $("<aside>")
  .addClass("sidebar left")
  .append($("<h3>").text("Quick Links"));

//TODO: more pages I might add- later though
const leftLinks = $("<ul>");
const leftItems = [
  { text: "All Leagues", href: "/leagues-page/leagues.html" },
  { text: "Transfers", href: "#" },
  { text: "Player Stats", href: "#" },
  { text: "Upcoming Fixtures", href: "#" },
  { text: "All Competitions", href: "#" },
];

leftItems.forEach((item) => {
  const list = $("<li>");
  const link = $("<a>").attr("href", item.href).text(item.text);

  $(list).append(link);
  $(leftLinks).append(list);
});

$(leftSide).append(leftLinks);

// * Middle
const middle = $("<main>").append($("<h2>").text("Latest News"));

// TODO: probably link to the news page or specific articles, sort by most recent
const news = $("<div>")
  .addClass("news-feed")
  .append(
    $("<p>").text(
      "⚽ Welcome to Football Tribune! Stay tuned for the latest football stories and match updates."
    )
  );

$(middle).append(news);
// * Right Sidebar
const rightSide = $("<aside>")
  .addClass("sidebar right")
  .append($("<h3>").text("Today's Matches"));

const rightLinks = $("<ul>").addClass("match-list");
const RightItems = [
  { text: "Premier League: Arsenal vs Chelsea", href: "#" },
  { text: "La Liga: Real Madrid vs Sevilla", href: "#" },
  { text: "Serie A: Inter vs Napoli", href: "#" },
];

RightItems.forEach((item) => {
  const list = $("<li>");
  // TODO: might add links to the matches so ppl can go find information about them- later though
  const link = $("<a>").attr("href", item.href).text(item.text);
  $(list).append(link);

  $(rightLinks).append(list);
});

$(rightSide).append(rightLinks);

$(mainContainer).append(leftSide, middle, rightSide);
//$("header").after(mainContainer);
$("footer").before(mainContainer);

// ! Footer
const footer = $("<p>").text("© 2025 Football Tribune. All rights reserved.");

$("footer").append(footer);
