# Vortex ⚡

A web-based gaming hardware storefront project focused on graphics cards and gaming laptops, with a ROG-inspired visual design and a PHP/MySQL backend for account functionality.

## 🌐 Live Demo

**[Open the Vortex website](https://afiffaour.github.io/Vortex/)**

The GitHub Pages deployment publishes the original static frontend from `Project/`. PHP/MySQL features remain available when the project is run through a PHP server such as XAMPP.

## ✨ Features

- Gaming-oriented storefront interface.
- Product pages for graphics cards and laptops.
- Product navigation and category dropdowns.
- Image carousels and interactive frontend elements.
- Account creation and login-related PHP pages.
- Dashboard functionality.
- MySQL-backed user data.
- Responsive styling using Bootstrap and custom CSS.
- Dedicated About/Mission section and branded visual assets.

## 🛠️ Tech Stack

- **Frontend:** HTML, CSS, JavaScript
- **UI framework:** Bootstrap 5.3.6
- **Backend:** PHP
- **Database:** MySQL / MariaDB
- **Development environment:** compatible with a local PHP server such as XAMPP

## 📁 Project Structure

```text
Project/
├── *.html                 # Product and informational pages
├── *.php                  # Dynamic pages and account/dashboard logic
├── *.css                  # Page-specific and shared styles
├── *.js                   # Client-side interactions
├── SQL.sql                # Database schema/data dump
├── bootstrap-5.3.6-dist/ # Bootstrap assets
└── images/                # Product and branding assets
```

Notable pages include:

- `index.html` — static Pages-compatible homepage based on the original Vortex frontend.
- `GraphicCards.html` — graphics-card catalogue.
- `5080.html` / `5090.html` — GPU product pages.
- `Laptop.html` — laptop catalogue.
- `aboutV.html` — brand mission page.
- `CreateAcc.php` — account creation flow.
- `dashbourd.php` — dashboard page.
- `config.php` — database configuration.

## 🗄️ Database

The repository includes a MariaDB/MySQL dump in `Project/SQL.sql`. It defines a `users` table containing username, password, and email fields for the account system.

> **Security:** the SQL dump should not contain production credentials. Passwords should be stored using a modern password-hashing function such as `password_hash()` and verified with `password_verify()`.

## 🚀 Local Setup

1. Install PHP and MariaDB/MySQL, or use a local development stack such as XAMPP.
2. Place the `Project` directory inside the server's web root.
3. Create the database represented by `SQL.sql` using phpMyAdmin or the MySQL CLI.
4. Update `config.php` with local database credentials.
5. Start Apache and MySQL.
6. Open the project through the local PHP server.

## 🎨 Design

The visual direction uses dark gaming aesthetics, product-focused layouts, custom CSS, Bootstrap components, image carousels, and ROG-inspired branding.

## 📌 Project Status

Academic web-development project demonstrating full-stack fundamentals: frontend layout, client-side interaction, PHP server-side processing, database integration, and authentication-related flows.

## 👤 Author

**Afif Faour** — https://github.com/AfifFaour
