"use strict";

const logo = $("<h1>").addClass("logo").text("⚽ The Football Tribunal");

const navHeader = $("<nav>");
const navList = $("<ul>").addClass("nav-links");

const navHome = $("<li>")
  .addClass("active")
  .append($("<a>").attr("href", "/index.html").text("Home"));

$("header").append(logo, navHeader);
