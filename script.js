// HEADER IMAGE POPUP
const header_image = document.getElementById("header-img");
const header_image_popup_container = document.getElementById("header-image-popup");
header_image.addEventListener("click", function() {
  if(header_image_popup_container.style.display === "none" || header_image_popup_container.style.display === "") {
    header_image_popup_container.style.display = "block";
    const rect = header_image.getBoundingClientRect();
    header_image_popup_container.style.top = rect.bottom + "px";
    header_image_popup_container.style.left = rect.left + "px";
  } else {
    header_image_popup_container.style.display = "none";
  }
});

// HEADER PLACEHOLDER CHANGE
document.addEventListener("DOMContentLoaded", function () {
  const searchBox = document.querySelector("#header-placeholder-change input");
  if (searchBox) {
    const container = document.querySelector("#header-placeholder-change");
    container.addEventListener("click", function () {
      setTimeout(() => {
        searchBox.placeholder = "Browney birthday cake";
      }, 1000);
    });
  }
});

// HEADER ICON
document.addEventListener("DOMContentLoaded", function() {
  const header_icon = document.getElementById("header-icon");
  const header_container = document.getElementById("header-icon-container");
  const header_closeBtn = document.getElementById("header-icon-container-close-btn");
  header_icon.addEventListener("click", function() {
    header_container.style.display = "block";
  });
  header_closeBtn.addEventListener("click", function() {
    header_container.style.display = "none";
  });
});

// SEARCH PAGE
function openPage() {
    window.location.href = "shop.html?show=search";
}
const url = new URLSearchParams(window.location.search);
if (url.get("show") === "search") {
    document.getElementById("shop-container-2").style.display="none";
    document.getElementById("shop-container-1").style.display="none";
    document.getElementById("shop-container-4").style.display = "block";
}

// HEART ICON CHANGE
document.querySelectorAll('.heart_change_icon').forEach(icon => {
    icon.addEventListener('click', () => {
        if (icon.classList.contains('heart_change_icon')) {
            icon.classList.toggle('heart_change_icon_active');
        }
    });
});

// shop.html
// SHOP CONTAINER
const container_1 = document.getElementById("shop-container-1");
const container_2 = document.getElementById("shop-container-2");
const container_3 = document.getElementById("shop-container-3");
const container_4 = document.getElementById("shop-container-4");
const open_container_2_btn = document.getElementById("open-shop-container-3");
const open_container_3_btn = document.getElementById("open-shop-container-4");
if (
    container_1 &&
    container_2 &&
    container_3 &&
    container_4 &&
    open_container_2_btn &&
    open_container_3_btn
) {
    function showContainer(containerToShow) {
        container_1.style.display = "none";
        container_2.style.display = "none";
        container_3.style.display = "none";
        container_4.style.display = "none";

        containerToShow.style.display = "block";
    }
    open_container_2_btn.addEventListener("click", () => {
        showContainer(container_3);
    });
    open_container_3_btn.addEventListener("click", () => {
        showContainer(container_4);
    });
}

// gallery.html
// GALLERY SLIDER
const slider = document.getElementById("gallery-slider");
const thirdImg = document.getElementById("gallery_section_slide_image_3");
if (slider && thirdImg) {
    let x = 0;
    let dir = 1;
    function gallerySlide() {
        if (slider.scrollLeft + slider.clientWidth >= slider.scrollWidth - 2) {
            dir = -1;
        }
        if (slider.scrollLeft <= 0) {
            dir = 1;
        }
        x += dir * 7;
        if (dir === 1) {
            thirdImg.style.zIndex = "2";
        }
        if (dir === -1) {
            thirdImg.style.zIndex = "999";
        }
        slider.scrollLeft = x;
        requestAnimationFrame(gallerySlide);
    }
    gallerySlide();
}