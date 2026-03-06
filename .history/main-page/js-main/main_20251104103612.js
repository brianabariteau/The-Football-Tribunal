"use strict";

const logo = $("<h1>").addClass("logo").text("⚽ The Football Tribunal");

const navHeader = $("<nav>");
const navList = $("<ul>").addClass("nav-links");

const navItems = [
  { text: "Home", href: "/index.html", active: true },
  { text: "Leagues", href: "/leagues-page/leagues.html" },
  { text: "News", href: "/news-page/news.html" },
  { text: "Info", href: "/info-page/info.html" },
  { text: "Shop", href: "/shop-page/shop.html" },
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

/*const navHome = $("<li>")
  .addClass("active")
  .append($("<a>").attr("href", "/index.html").text("Home"));

const navLeagues = $("<li>").append(
  $("<a>").attr("href", "/leagues-page/leagues.html").text("Leagues")
);

const navNews = $("<li>").append(
  $("<a>").attr("href", "/news-page/news.html").text("News")
);

const navInfo = $("<li>").append(
  $("<a>").attr("href", "/info-page/info.html").text("Info")
);

const navShop = $("<li>").append(
  $("<a>").attr("href", "/shop-page/shop.html").text("Shop")
);

$(navList).append(navHome, navLeagues, navNews, navInfo, navShop);

$(navHeader).append(navList);

$("header").append(logo, navHeader); */
