# Vortex

A gaming-hardware storefront concept featuring gaming laptops and graphics cards, built with HTML, CSS, JavaScript, PHP, and MySQL.

[Live demo](https://afiffaour.github.io/Vortex/) · [Source code](https://github.com/AfifFaour/Vortex)

> The GitHub Pages demo serves the static HTML, CSS, and JavaScript experience. PHP and MySQL features require a PHP-capable server and are not executed by GitHub Pages.

## Overview

Vortex presents gaming hardware through a dark, product-focused interface inspired by gaming technology brands. The project includes catalogue pages, individual GPU pages, responsive navigation, and a PHP/MySQL account flow for local hosting.

## Features

- Gaming laptop and graphics-card catalogues.
- Dedicated pages for featured graphics cards.
- Product and category navigation.
- Responsive layouts built with Bootstrap and custom CSS.
- JavaScript interactions and carousel behaviour.
- PHP account creation and dashboard pages.
- MySQL/MariaDB schema for account functionality.
- About and mission content.

## Technology

| Area | Stack |
|---|---|
| Frontend | HTML, CSS, JavaScript |
| UI framework | Bootstrap 5.3.6 |
| Backend | PHP |
| Database | MySQL / MariaDB |
| Local environment | XAMPP, Apache, or another PHP-capable server |

## Project structure

```text
Project/
├── *.html                  Static website pages
├── *.php                   Server-side pages
├── *.css / *.js            Styles and interactions
├── images/                 Product and interface assets
├── bootstrap-5.3.6-dist/   Bootstrap assets
├── SQL.sql                 Database schema
└── config.php              Local database configuration
```

Key pages include `index.html`, `GraphicCards.html`, `5080.html`, `5090.html`, `Laptop.html`, and `aboutV.html`.

## Run locally

### Static version

Open the static pages in a browser or serve the `Project/` directory using a local web server.

### PHP and MySQL version

1. Install XAMPP or another PHP and MySQL/MariaDB environment.
2. Place the `Project/` directory in the server web root.
3. Create a database and import `Project/SQL.sql`.
4. Configure `Project/config.php` with local database credentials.
5. Start Apache and MySQL/MariaDB.
6. Open the project through the local server URL.

Keep real credentials outside source control. Do not use production credentials in a local configuration committed to GitHub.

## Project context

Vortex was developed as a web-development project to practise responsive frontend design, interactive JavaScript, PHP server-side processing, and relational database integration.

## Author

**Afif Faour** · [GitHub](https://github.com/AfifFaour)
