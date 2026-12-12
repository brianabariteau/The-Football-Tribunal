# The Football Tribunal

The Football Tribunal is a football website for fans who want one place to browse leagues, look up clubs and fixtures, and read football news. I started it as a personal project inspired by a football site I built for my User Interfaces class at John Abbott College.

## What you can explore

- A [league directory](leaguespage/leaguespage.html) covering leagues in Europe and the Americas, including the Premier League, La Liga, Serie A, and MLS.
- A [Premier League hub](leaguespage/leagues/england/premier-league/premier-league.html) with club pages, standings, and fixtures for multiple seasons. The [full fixture list](leaguespage/leagues/england/premier-league/view-all-fixtures.html) lets you browse beyond the league page’s preview.
- A [news section](news/news.html) that shows how football stories will be presented as the site grows.

## Project status

This project is in development. The Premier League has the most complete coverage. Several other leagues are listed in the directory while their pages are still planned, and the news section contains sample stories. The standings and fixture views use season data stored in the repository.

## Built with

HTML, CSS, JavaScript, and jQuery. The site serves its pages and JSON files directly over HTTP.

## Run locally

With Python 3 installed, run this command from the repository root.

```sh
python -m http.server 8000
```

Open [http://localhost:8000](http://localhost:8000) to browse the site. Some scripts, styles, and data files are loaded over HTTP, so start the server before opening the homepage.
