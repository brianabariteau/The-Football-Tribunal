"use strict";

const logo = $("<h1>").addClass("logo").text("⚽ The Football Tribunal");

const navHeader = $("<nav>");
const navList = $("<ul>").addClass("nav-links");
const navHome = $("<li>").addClass("active").text("Home").href("/index.html");
$(navList).append(navHome);
$(navHeader).append(navList);

$("header").append(logo, navHeader);
