const images = document.querySelectorAll(".gallery img");

let currentIndex = 0;

/* Open Lightbox */

function openLightbox(index) {
  currentIndex = index;

  document.getElementById("lightbox").style.display = "flex";

  updateImage();
}

/* Update Image */

function updateImage() {
  document.getElementById("lightboxImage").src = images[currentIndex].src;

  document.getElementById("counter").innerText =
    currentIndex + 1 + " / " + images.length;
}

/* Close */

function closeLightbox() {
  document.getElementById("lightbox").style.display = "none";
}

/* Next */

function nextImage() {
  currentIndex++;

  if (currentIndex >= images.length) {
    currentIndex = 0;
  }

  updateImage();
}

/* Previous */

function prevImage() {
  currentIndex--;

  if (currentIndex < 0) {
    currentIndex = images.length - 1;
  }

  updateImage();
}

/* Category Filter */

function filterImages(category) {
  const items = document.querySelectorAll(".gallery-item");

  items.forEach(function (item) {
    if (category === "all") {
      item.style.display = "block";
    } else if (item.classList.contains(category)) {
      item.style.display = "block";
    } else {
      item.style.display = "none";
    }
  });
}

/* Search */

function searchImages() {
  let search = document.getElementById("searchBox").value.toLowerCase();

  let items = document.querySelectorAll(".gallery-item");

  items.forEach(function (item) {
    let text = item.innerText.toLowerCase();

    if (text.includes(search)) {
      item.style.display = "block";
    } else {
      item.style.display = "none";
    }
  });
}

/* Dark Mode */

function toggleDarkMode() {
  document.body.classList.toggle("dark-mode");
}

/* Keyboard Controls */

document.addEventListener("keydown", function (event) {
  if (event.key === "ArrowRight") {
    nextImage();
  }

  if (event.key === "ArrowLeft") {
    prevImage();
  }

  if (event.key === "Escape") {
    closeLightbox();
  }
});

/* Auto Slideshow */

setInterval(function () {
  if (document.getElementById("lightbox").style.display === "flex") {
    nextImage();
  }
}, 3000);
