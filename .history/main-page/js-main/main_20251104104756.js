"use strict";

// ! Header
//const logo = $("<h1>").addClass("logo").text("⚽ The Football Tribunal");

const logo = $("<h1>").addClass("logo");
/*const logoImg = $("<img>")
  .attr("data-src", "/assets/Vintage Soccer Tribune Emblem.png")
  .attr("alt", "The Football Tribunal Logo")
  .addClass("logo-img");*/
const logoLink = $("<a>")
  .attr("href", "main-page/index.html")
  .append(
    $("<img>")
      .attr("src", "/assets/logo.png")
      .attr("alt", "The Football Tribunal")
      .addClass("logo-img")
  )
  .append(" The Football Tribunal");
$(logo).append(logoLink);
//$(logo).append(logoImg).append(" The Football Tribunal");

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

// ! Main portion
