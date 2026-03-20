let screen = document.querySelector(".screen");
let c = document.querySelector(".celcius");
let f = document.querySelector(".farenhite");
let Ans1 = document.querySelector(".Ans1");
let Ans2 = document.querySelector(".Ans2");
let x;

let C_value;
let F_value;
c.onclick = function () {
    let val = screen.value;
    val=Number(val);
    C_value = (val-32)/0.5;
    Ans1.textContent = "The Temperature in Kelvin is " + screen.value;
    Ans2.textContent = "The Temperature in Celcius is "+ C_value + "c";
};
f.onclick = function () {
    let val = screen.value;
    val=Number(val);
    F_value = (1.8*val)+32;
    Ans1.textContent = "The Temperature in Kelvin is " + screen.value;
    Ans2.textContent = "The Temperature in Farenhite is "+ F_value + "F";
};



