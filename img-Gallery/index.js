// index.js
let scrollContainer = document.querySelector(".gallery");
let backbtn = document.querySelector(".backbtn");
let nextbtn = document.querySelector(".nextbtn");

scrollContainer.addEventListener("wheel", (event) => {
  event.preventDefault();
  scrollContainer.scrollLeft += event.deltaY;
  scrollContainer.style.scrollBehavior = "auto";
});

nextbtn.addEventListener("click", (evt) => {
  scrollContainer.style.scrollBehavior = "smooth";
  scrollContainer.scrollLeft += 900;
});

backbtn.addEventListener("click", (evt) => {
  scrollContainer.style.scrollBehavior = "smooth";
  scrollContainer.scrollLeft -= 900;
});
