let hrs = document.querySelector("#hrs");
let min = document.querySelector("#min");
let sec = document.querySelector("#sec");
let play = document.querySelector(".play");
let stop = document.querySelector(".stop");
let replay = document.querySelector(".replay");

let hourse = 0;
let seconds = 0;
let minutes = 0;
let intervalId; // Store the interval ID here

play.addEventListener("click", () => {
  if (!intervalId) {
    // Prevent multiple intervals from being created
    intervalId = setInterval(() => {
      sec.innerHTML = (seconds < 10 ? "0" : "") + seconds;
      seconds++;
      if (seconds >= 60) {
        seconds = 0;
        minutes++;
        min.innerHTML = (minutes < 10 ? "0" : "") + minutes;
      }
      if (minutes >= 60) {
        minutes = 0;
        hourse++;
        hrs.innerHTML = (hourse < 10 ? "0" : "") + hourse;
      }
    }, 1000);
  }
});

stop.addEventListener("click", () => {
  clearInterval(intervalId); // Stop the interval
  intervalId = null; // Reset interval ID
});

replay.addEventListener("click", () => {
  clearInterval(intervalId); // Stop the interval if it's running
  intervalId = null; // Reset interval ID
  seconds = 0;
  minutes = 0;
  hourse = 0;
  sec.innerHTML = "00";
  min.innerHTML = "00";
  hrs.innerHTML = "00";
});
