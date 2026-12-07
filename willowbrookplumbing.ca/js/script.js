$(window).scroll(function () {
  var scroll = $(window).scrollTop();
  if (scroll < 100) {
    $('.fixed-top').css({
      "background": "transparent",
      "box-shadow": "none"
    });
  } else {
    $('.fixed-top').css({
      "background": "#fff",
      "box-shadow": "9px 8px 15px -1px rgb(0 0 0 / 10%)"

    });
  }
});


const menu = document.querySelector(".menu");
const times = document.querySelector(".times");
const small = document.querySelector(".small");
const large = document.querySelector(".large");
const overlay = document.querySelector(".overlay");

menu.addEventListener("click", function () {
  small.classList.add("show");
  overlay.classList.add("show");
});
times.addEventListener("click", function () {
  small.classList.remove("show");
  overlay.classList.remove("show");
});

overlay.addEventListener("click", () => {
  small.classList.remove("show");
  overlay.classList.remove("show");
});

// 1. Target ONLY the icons (the dropdown arrows) 
const toggleIcons = document.querySelectorAll(".link-sm > i");

toggleIcons.forEach((icon) => {
  icon.addEventListener("click", function (e) {
    // Prevent the click from triggering any parent dropdowns
    e.stopPropagation();
    e.preventDefault();

    // 2. Find the parent <li> and then its specific sub-menu
    const parentLi = this.parentElement;
    const innerMenu = parentLi.querySelector(":scope > .sub-menu-sm");

    if (!innerMenu) return;

    if (innerMenu.classList.contains("open")) {
      // --- CLOSING ---
      innerMenu.style.maxHeight = innerMenu.scrollHeight + "px";
      void innerMenu.offsetHeight;
      innerMenu.style.maxHeight = "0px";
      innerMenu.classList.remove("open");

      this.style.transform = "rotate(0deg)";
      this.style.transition = "transform 0.3s";

    } else {
      // --- OPENING ---
      innerMenu.classList.add("open");
      innerMenu.style.maxHeight = innerMenu.scrollHeight + "px";

      this.style.transform = "rotate(180deg)";
      this.style.transition = "transform 0.3s";

      // Remove max-height limit after animation to allow nested dropdowns
      setTimeout(() => {
        if (innerMenu.classList.contains("open")) {
          innerMenu.style.maxHeight = "none";
        }
      }, 300);
    }
  });
});


$(window).scroll(function () {
  if ($(this).scrollTop() > 100) {
    $('.sticky-top-1').addClass('sticky')
  } else {
    $('.sticky-top-1').removeClass('sticky')
  }
});




