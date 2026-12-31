function toggleSearchBar(){
    const SearchBar=document.getElementById("SearchBar");
    SearchBar.style.display=SearchBar.style.display==='block'?'none':'block';
}


  document.addEventListener("DOMContentLoaded", function () {
    const productLink = document.querySelector(".dropdown > a");
    const dropdownMenu = document.querySelector(".dropdown-menu");

    productLink.addEventListener("click", function (e) {
      e.preventDefault();
      dropdownMenu.classList.toggle("show");
    });
    document.addEventListener("click", function (e) {
      if(!productLink.contains(e.target) && !dropdownMenu.contains(e.target)) {
        dropdownMenu.classList.remove("show");
      }
    });
  });


const slides = document.querySelectorAll('.carousel-image');
const PBtn = document.querySelector('.carousel-btn.prev');
const NBtn = document.querySelector('.carousel-btn.next');
const FSBtn = document.getElementById('firstSlideBtn');
const SSBtn = document.getElementById('secondSlideBtn');
const pausePlayBtn = document.getElementById('pausePlayBtn');

let firstIndex = 0;
let autoSlider = null;
let isPaused = false;

function showSlide(index) {
  slides.forEach((slide, i) => {
    slide.classList.toggle('active', i === index);
  });
  firstIndex = index;
}
 PBtn.addEventListener('click', () => {
  firstIndex = (firstIndex === 0) ? slides.length - 1 : firstIndex - 1;
  showSlide(firstIndex);
});

NBtn.addEventListener('click', () => {
  firstIndex = (firstIndex === slides.length - 1) ? 0 : firstIndex + 1;
  showSlide(firstIndex);
});

firstSlideBtn.addEventListener('click', () => {
  showSlide(0);
  resetAutoSlide();
});

secondSlideBtn.addEventListener('click', () => {
  if (slides.length > 1) {
    showSlide(1);
    resetAutoSlide();
  }
});

pausePlayBtn.addEventListener('click', () => {
  if (isPaused) {
    startAutoSlide();
    pausePlayBtn.innerHTML = '&#10073;&#10073;'; // pause icon
  } else {
    stopAutoSlide();
    pausePlayBtn.innerHTML = '&#9658;'; // play icon
  }
  isPaused = !isPaused; // Only toggle here!
});

function nextSlide() {
  let nextIndex = (firstIndex + 1) % slides.length;
  showSlide(nextIndex);
}

function startAutoSlide() {
  if (autoSlider) clearInterval(autoSlider);
  autoSlider = setInterval(nextSlide, 5000);
  // Keep pause state unchanged when starting or stopping the timer.
}

function stopAutoSlide() {
  clearInterval(autoSlider);
  // Keep pause state unchanged when starting or stopping the timer.
}

function resetAutoSlide() {
  if (!isPaused) {
    startAutoSlide();
  }
}

showSlide(firstIndex);
startAutoSlide();

