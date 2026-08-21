function toggleSearchBar() {
  const searchBar = document.getElementById("SearchBar");
  if (!searchBar) return;
  searchBar.style.display = searchBar.style.display === "block" ? "none" : "block";
  if (searchBar.style.display === "block") {
    const input = searchBar.querySelector("input");
    if (input) input.focus();
  }
}

const PRODUCT_ROUTES = [
  { keys: ["5080", "rtx 5080", "graphic card 5080"], url: "5080.html" },
  { keys: ["5090", "rtx 5090", "graphic card 5090"], url: "5090.html" },
  { keys: ["strix", "g15", "asus", "laptop 1"], url: "laptop1.html" },
  { keys: ["zephyrus", "g14", "laptop 2"], url: "laptop2.html" },
  { keys: ["graphic cards", "graphics card", "gpu", "gpu cards"], url: "GraphicCards.html" },
  { keys: ["laptops", "laptop", "notebook"], url: "Laptop.html" },
  { keys: ["home", "vortex"], url: "index.html" }
];

function performSearch(query) {
  const q = query.trim().toLowerCase();
  if (!q) return;
  const match = PRODUCT_ROUTES.find(item => item.keys.some(key => q.includes(key)));
  if (match) {
    window.location.href = match.url;
  } else {
    alert("No Vortex product matched your search. Try RTX 5080, RTX 5090, laptop, or graphics card.");
  }
}

document.addEventListener("DOMContentLoaded", function () {
  const productLink = document.querySelector(".dropdown > a");
  const dropdownMenu = document.querySelector(".dropdown-menu");

  if (productLink && dropdownMenu) {
    productLink.addEventListener("click", function (e) {
      e.preventDefault();
      dropdownMenu.classList.toggle("show");
    });
    document.addEventListener("click", function (e) {
      if (!productLink.contains(e.target) && !dropdownMenu.contains(e.target)) {
        dropdownMenu.classList.remove("show");
      }
    });
  }

  const searchForm = document.querySelector(".search-form");
  if (searchForm) {
    searchForm.addEventListener("submit", function (e) {
      e.preventDefault();
      const input = searchForm.querySelector("input[name='query']");
      if (input) performSearch(input.value);
    });
  }

  const slides = document.querySelectorAll(".carousel-image");
  const prevBtn = document.querySelector(".carousel-btn.prev");
  const nextBtn = document.querySelector(".carousel-btn.next");
  const firstBtn = document.getElementById("firstSlideBtn");
  const secondBtn = document.getElementById("secondSlideBtn");
  const pausePlayBtn = document.getElementById("pausePlayBtn");

  if (!slides.length) return;

  let currentIndex = 0;
  let autoSlider = null;
  let isPaused = false;

  function showSlide(index) {
    currentIndex = (index + slides.length) % slides.length;
    slides.forEach((slide, i) => slide.classList.toggle("active", i === currentIndex));
  }

  function nextSlide() { showSlide(currentIndex + 1); }
  function startAutoSlide() {
    clearInterval(autoSlider);
    if (!isPaused && slides.length > 1) autoSlider = setInterval(nextSlide, 5000);
  }
  function stopAutoSlide() { clearInterval(autoSlider); }
  function resetAutoSlide() { stopAutoSlide(); startAutoSlide(); }

  if (prevBtn) prevBtn.addEventListener("click", () => { showSlide(currentIndex - 1); resetAutoSlide(); });
  if (nextBtn) nextBtn.addEventListener("click", () => { showSlide(currentIndex + 1); resetAutoSlide(); });
  if (firstBtn) firstBtn.addEventListener("click", () => { showSlide(0); resetAutoSlide(); });
  if (secondBtn) secondBtn.addEventListener("click", () => { if (slides.length > 1) { showSlide(1); resetAutoSlide(); } });

  if (pausePlayBtn) {
    pausePlayBtn.addEventListener("click", () => {
      isPaused = !isPaused;
      if (isPaused) {
        stopAutoSlide();
        pausePlayBtn.innerHTML = "&#9658;";
      } else {
        startAutoSlide();
        pausePlayBtn.innerHTML = "&#10073;&#10073;";
      }
    });
  }

  showSlide(0);
  startAutoSlide();
});