"use strict";

// ! Header
const logo = $("<h1>").addClass("logo");
const logoLink = $("<a>")
  .attr("href", "../index.html")
  .append(
    $("<img>")
      .attr("src", "../assets/Vintage Soccer Tribune Emblem.png")
      .attr("alt", "The Football Tribunal")
      .addClass("logo-img"),
  );

const logoText = $("<span>").text("The Football Tribunal");

$(logo).append(logoLink, logoText);

const navHeader = $("<nav>");
const navList = $("<ul>").addClass("nav-links");

const navItems = [
  { text: "Home", href: "../index.html", active: true },
  { text: "Leagues", href: "./leaguespage.html" },
  { text: "News", href: "../news/news.html" },
  { text: "Info", href: "../info/info.html" },
  { text: "Shop", href: "../shop/shop.html" },
];

navItems.forEach((item) => {
  const list = $("<li>");

  const link = $("<a>").attr("href", item.href).text(item.text);

  $(list).append(link);
  $(navList).append(list);
});

$(navHeader).append(navList);
$("header").append(logo, navHeader);

// ! Main portion
const middle = $("<main>")
  .addClass("page-content")
  .append($("<h2>").text("All Leagues"));

const leaguesGrid = $("<div>").addClass("league-grid");

const leagueItems = [
  {
    text: "Premier League",
    href: "./leagues/england/premier-league/premier-league.html",
    img: "https://upload.wikimedia.org/wikipedia/en/thumb/f/f2/Premier_League_Logo.svg/3840px-Premier_League_Logo.svg.png",
  },
  {
    text: "La Liga",
    href: "./leagues/spain/la-liga/la-liga.html",
    img: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/54/LaLiga_EA_Sports_2023_Vertical_Logo.svg/1920px-LaLiga_EA_Sports_2023_Vertical_Logo.svg.png",
  },
  {
    text: "Serie A",
    href: "./leagues/italy/serie-a/serie-a.html",
    img: "https://upload.wikimedia.org/wikipedia/en/thumb/a/ab/Serie_A_ENILIVE_logo.svg/960px-Serie_A_ENILIVE_logo.svg.png",
  },
  {
    text: "Bundesliga",
    href: "./leagues/germany/bundesliga/bundesliga.html",
    img: "https://upload.wikimedia.org/wikipedia/en/thumb/d/df/Bundesliga_logo_%282017%29.svg/1920px-Bundesliga_logo_%282017%29.svg.png",
  },
  {
    text: "Ligue 1",
    href: "./leagues/france/ligue-1/ligue-1.html",
    img: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/7b/Logo_Ligue_1_McDonald%27s_2024.svg/960px-Logo_Ligue_1_McDonald%27s_2024.svg.png",
  },
  {
    text: "Eredivisie",
    href: "./leagues/netherlands/eredivisie/eredivisie.html",
    img: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/0f/Eredivisie_nieuw_logo_2017-.svg/3840px-Eredivisie_nieuw_logo_2017-.svg.png",
  },
  {
    text: "Liga Portugal",
    href: "./leagues/portugal/liga-portugal/liga-portugal.html",
    img: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d5/Liga_Portugal_Betclic_logo.svg/1280px-Liga_Portugal_Betclic_logo.svg.png",
  },
  {
    text: "Campeonato Brasileiro Série A",
    href: "./leagues/brazil/série-a/série-a.html",
    img: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/2b/Campeonato_Brasileiro_S%C3%A9rie_A_logo_%282024%29.svg/1280px-Campeonato_Brasileiro_S%C3%A9rie_A_logo_%282024%29.svg.png",
  },
  {
    text: "AFA Liga Profesional de Fútbol",
    href: "./leagues/argentina/liga-profesional/liga-profesional.html",
    img: "https://upload.wikimedia.org/wikipedia/en/a/ad/Liga_profesional_afa_logo26.png",
  },
  {
    text: "Major League Soccer",
    href: "./leagues/united-states/mls/mls.html",
    img: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c7/Major_League_Soccer_logo.svg/1280px-Major_League_Soccer_logo.svg.png",
  },
  {
    text: "Liga MX",
    href: "./leagues/mexico/liga-mx/liga-mx.html",
    img: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/22/Liga_MX_logo.svg/1920px-Liga_MX_logo.svg.png",
  },
  {
    text: "Süper Lig",
    href: "./leagues/turkey/süper-lig.html",
    img: "https://upload.wikimedia.org/wikipedia/en/2/2a/S%C3%BCperLig-Logo_%282024%29.png",
  },
];

leagueItems.forEach((item) => {
  // TODO: might add links to the matches so ppl can go find information about them- later though
  const link = $("<a>")
    .attr("href", item.href)
    .addClass("league-card")
    .append(
      $("<img>")
        .attr("src", item.img)
        .attr("alt", item.text + "Logo")
        .addClass("league-logo"),
    )
    .append($("<p>").text(item.text));
  $(leaguesGrid).append(link);
});

$(middle).append(leaguesGrid);

$("body").append(middle);
$("footer").before(middle);

// ! Footer
const footer = $("<p>").text("© 2025 Football Tribune. All rights reserved.");

$("footer").append(footer);
