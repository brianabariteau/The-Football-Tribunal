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
const middle = $("<main>").addClass("page-content");

// * Title Section
const titleSection = $("<section>").addClass("league-header");
const titleImg = $("<img>")
  .attr("src", "../../../assets/league-logos/Premier-League.png")
  .attr("alt", "Premier League Logo")
  .addClass("league-logo lazy");

const title = $("<div>")
  .append($("<h2>").text("Premier League"))
  .append(
    $("<p>").text(
      "The Premier League, based in England, is widely regarded as the most popular and competitive football league in the world. Featuring 20 clubs who play 38 matches each season, it showcases iconic teams such as Manchester United, Liverpool, Arsenal, Chelsea, and Manchester City. Known for its fast-paced style, global fanbase, and record-breaking TV deals, the Premier League attracts the best players and managers from around the globe."
    )
  )
  .append(
    $("<p>").text(
      "Beyond the league title, English clubs also compete in domestic trophies like the FA Cup, EFL Cup (Carabao Cup), and the FA Community Shield, making each season packed with opportunities for glory. With its mix of history, drama, and world-class talent, the Premier League stands as the benchmark of modern football."
    )
  );

$(titleSection).append(titleImg, title);

// ! Footer
const footer = $("<p>").text("© 2025 Football Tribune. All rights reserved.");

$("footer").append(footer);
