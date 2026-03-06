"use strict";

const logo = $("<h1>").addClass("logo").text("⚽ The Football Tribunal");

const navHeader = $("<nav>");
const navList = $("<ul>").addClass("nav-links");

const navHome = $("<li>")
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

$("header").append(logo, navHeader);
