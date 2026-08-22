# Vortex ⚡

Vortex is a gaming-hardware storefront website built around a dark, ROG-inspired visual style. It presents gaming laptops and graphics cards and includes a PHP/MySQL account system for local/server-side use.

## 🌐 Live Demo

**[Open the Vortex demo](https://afiffaour.github.io/Vortex/)**

The GitHub Pages demo serves the static website from `Project/`. PHP and MySQL features are **not executed by GitHub Pages**; use a PHP-capable server such as XAMPP for the complete application.

## ✨ Features

- Gaming laptop and graphics-card catalogue pages
- Individual product pages for the featured GPUs
- Product/category navigation
- Responsive layouts and Bootstrap components
- JavaScript-powered interactive elements and carousel
- Branded gaming/cyber visual design
- PHP account creation and dashboard pages
- MySQL/MariaDB database schema for user accounts
- About/Mission page

## 🛠️ Tech Stack

- **Frontend:** HTML, CSS, JavaScript
- **UI framework:** Bootstrap 5.3.6
- **Backend:** PHP
- **Database:** MySQL / MariaDB
- **Local server:** XAMPP, Apache, or another PHP-capable server

## 📁 Project Structure

```text
Vortex/
├── Project/                  # Main website source
│   ├── *.html                # Public/static pages
│   ├── *.php                 # Server-side/account pages
│   ├── *.css                 # Stylesheets
│   ├── *.js                  # Client-side scripts
│   ├── images/               # Website assets
│   ├── bootstrap-5.3.6-dist/ # Bootstrap assets
│   ├── SQL.sql               # Database schema
│   └── config.php            # Local database configuration
├── .github/workflows/        # GitHub Pages deployment
└── README.md
```

Important pages include:

- `index.html` — homepage
- `GraphicCards.html` — graphics-card catalogue
- `5080.html` / `5090.html` — featured GPU pages
- `Laptop.html` — laptop catalogue
- `aboutV.html` — About/Mission page
- `CreateAcc.php` — PHP account creation flow
- `dashbourd.php` — dashboard
- `config.php` — database connection configuration

## 🗄️ Database

`Project/SQL.sql` contains the MySQL/MariaDB schema used by the account functionality.

**Do not commit real database credentials or production secrets.** Keep environment-specific credentials out of source control and use secure password hashing for user passwords.

## 🚀 Run Locally

### Static website

You can open the static pages directly in a browser, or serve the `Project/` directory with a local web server.

### Full PHP/MySQL version

1. Install XAMPP or another PHP + MySQL/MariaDB environment.
2. Copy the repository's `Project/` directory into the server web root.
3. Create/import the database using `Project/SQL.sql`.
4. Configure `Project/config.php` with your local database host, database name, username, and password.
5. Start Apache and MySQL/MariaDB.
6. Open the project through the local server URL rather than `file://`.

> GitHub Pages can host the static HTML/CSS/JS portion, but it cannot run the PHP backend or connect directly to MySQL.

## 🎨 Design

Vortex uses a dark gaming aesthetic with neon/cyber-inspired visuals, product-focused layouts, Bootstrap components, custom CSS, and interactive JavaScript elements.

## 📌 Project Status

Completed academic web-development project demonstrating frontend design, responsive UI, JavaScript interaction, PHP server-side processing, MySQL integration, and basic account functionality.

## 👤 Author

**Afif Faour** — https://github.com/AfifFaour
