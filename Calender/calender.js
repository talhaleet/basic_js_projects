let date = document.querySelector(".date");
let day = document.querySelector(".day");
let month = document.querySelector(".month");
let year = document.querySelector(".year");

let days = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];
let months = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

  let d = new Date();
  date.innerHTML = (d.getDate() < 10 ? "0" : "") + d.getDate();
  day.innerHTML = days[d.getDay()];
  month.innerHTML = months[d.getMonth()];
  year.innerHTML = d.getFullYear();
