"use strict";

const logo = $("<h1>").addClass("logo").text("⚽ The Football Tribunal");

const navigationHeader = $("<nav>");
const navList = $("<ul>").addClass("nav-links");
const navHome = $("<li>").addClass("active").text("Home").href("/index.html");

$("header").append(logo);
