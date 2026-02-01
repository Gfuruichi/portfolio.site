document.addEventListener("DOMContentLoaded", () => {
  const hamburger = document.getElementById("hamburger");
  const nav = document.getElementById("main-nav");

  hamburger.addEventListener("click", () => {
    nav.classList.toggle("active");

    if (nav.classList.contains("active")) {
      hamburger.textContent = "✕";
    } else {
      hamburger.textContent = "☰";
    }
  });
});

const pcImg = document.getElementById("pcImg");
const spWrap = document.getElementById("spWrap");

pcImg.addEventListener("load", () => {
  const pcHeight = pcImg.clientHeight;
  spWrap.style.height = pcHeight + "px";
});