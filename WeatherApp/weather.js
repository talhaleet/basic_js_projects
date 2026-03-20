const apikey = "b6dfb9b148197336380ff1049380d0fb";
const URL =
    "https://api.openweathermap.org/data/2.5/weather?units=metric&q=";
const search = document.querySelector(".search-box");
const btn = document.querySelector(".btn");

  

async function checkWeather(city) {
    const response = await fetch(URL + city + `&appid=${apikey}`);
    var data = await response.json();
    document.querySelector(".city").innerHTML = data.name;
    document.querySelector(".temp").innerHTML =Math.round(data.main.temp)+`°C`;
    document.querySelector(".humidity").innerHTML = `${data.main.humidity}%`;
    document.querySelector(".wind").innerHTML = `${data.wind.speed}km/h`;

} 




btn.addEventListener('click', () => {
    checkWeather(search.value);
})