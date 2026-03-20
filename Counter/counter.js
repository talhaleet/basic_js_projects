let btnincrease = document.querySelector(".btn-increase");
let btndecrease = document.querySelector(".btn-decrease");
let btnreset = document.querySelector(".btn-Reset");
let Ans = document.querySelector(".Ans");

let i=0;
btnincrease.onclick = function () {
    Ans.textContent = ++i;
}
btndecrease.onclick = function () {
    
    Ans.textContent = --i;
}
btnreset.onclick = function () {
    Ans.textContent = 0;
    i = 0;
}