<?php
session_start();
if (!isset($_SESSION['username'])) {
  header("Location: login.php");
  exit;
}
?>

<!DOCTYPE html>
<html lang="en">

<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <link href="CSS.css" rel="StyleSheet" />
  <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0-beta3/css/all.min.css" />
  <link rel="" href="bootstrap-5.3.6-dist/css/bootstrap.min.css" />
  <title>Vortex</title>
</head>

<body>
  <div id="container">
    <header>
      <img src="images/logo.png" alt="vortex logo" class="logo" />

      <ul class="main-nav">
        <li class="dropdown">
          <a href="#" class="products-link">PRODUCTS</a>
          <div class="dropdown-menu">
            <div class="dropdown-content">
              <div class="product-category">
                <h4>Laptops</h4>
                <ul>
                  <li><a href="laptop1.html">asus RoG Strix G15</a></li>
                  <li><a href="laptop2.html">ROG Zephyrus G14 GA401</a></li>
                </ul>
              </div>
              <div class="product-category">
                <h4>External Graphic Docks</h4>
                <ul>
                  <li><a href="5080.html">rtx 5080</a></li>
                  <li><a href="5090.html">rtx 5090</a></li>
                </ul>
              </div>
            </div>
          </div>
        </li>
      </ul>

      <form action="search.php" method="GET" class="search-form">
         <i class="fas fa-search search-icon" onclick="toggleSearchBar()"></i>
        <div class="SearchBar" id="SearchBar">
          <input type="text" name="query" placeholder="" required <button type="submit"></>
        </div>
      </form>
    </header>

    <section id="CreateAcc" href="CreateAcc.html">
      <a id="Acc" href="CreateAcc.php">Create an account for better product support!</a>
    </section>

    <section class="carousel-container">
      <div class="carousel-slide">
        <img src="images/fwebp.webp" class="carousel-image active" />
        <img src="images/fwebp1.webp" class="carousel-image" />
      </div>

      <button class="carousel-btn prev">&#10094;</button>
      <button class="carousel-btn next">&#10095;</button>

      <div class="carousel-controls-minimal">
        <button id="firstSlideBtn" class="bar-btn"></button>
        <button id="secondSlideBtn" class="bar-btn"></button>
        <button id="pausePlayBtn" class="pause-play-btn">
          &#10073;&#10073;
        </button>
      </div>
    </section>
    <br /><br /><br /><br />

    <p id="prodtext">Our Products</p>

    <div class="prodmenu">
      <div class="prodimage">
        <a href="Laptop.html">
          <img src="images/lapimg.png" alt="" class="prodimg" />
        </a>
        <a class="AA" href="Laptop.html">Laptops</a>
      </div>
      <div class="prodimage">
        <a href="GraphicCards.html">
          <img src="images/gcimg.png" alt="" class="prodimg1" />
        </a>
        <a class="AA" href="GraphicCards.html">Graphics Cards</a>
      </div>
    </div>
    <br /><br />
  </div>

  <footer>
    <nav class="navb">
      <li><a href="aboutV.html">about V</a></li>
    </nav>
    <p>&copy; V - Vortex</p>
  </footer>

  <script src="JS.js"></script>
</body>

</html>