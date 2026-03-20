let btn = document.querySelector(".color");
let btndark= document.querySelector(".color_dark");
let heading = document.querySelector(".h1");
let screen=document.querySelector(".get");
let body = document.querySelector("body");
let main = document.querySelector(".main");
let btn1 = document.querySelector(".btn1");
let btn2 = document.querySelector(".btn2");
let btn3 = document.querySelector(".btn3");
let btn4 = document.querySelector(".btn4");
let btn5 = document.querySelector(".btn5");
let btn6 = document.querySelector(".btn6");
let btn7 = document.querySelector(".btn7");
let btn8 = document.querySelector(".btn8");
let btn9 = document.querySelector(".btn9");
let btn0 = document.querySelector(".btn0");
let ans = document.querySelector(".Ans");
let equ = document.querySelector(".btnequal");
let minus = document.querySelector(".subt");
let mul = document.querySelector(".mul");
let add = document.querySelector(".add");
let devide = document.querySelector(".devide"); 
let cancle = document.querySelector(".cancle");
let btnmodulo = document.querySelector(".btnmod");
let sqrt = document.querySelector(".sqrt");
let pow = document.querySelector(".pow");
let log=document.querySelector(".log");
btndark.onclick = function () {
    body.style.backgroundColor = "black";
    main.style.backgroundColor = "white";
    heading.style.color = "white";
    screen.style.backgroundColor = "lightgrey";
    screen.style.borderRadiustop = "20px";

};
btn.onclick= function () {
    body.style.backgroundColor = "white";
    main.style.backgroundColor = "black";
    heading.style.color = "black";
    screen.style.backgroundColor = "aliceblue";
    screen.style.borderRadiustop = "11px";

};

log.onclick= function () {
    ans.textContent = "log"; 
};
sqrt.onclick= function () {
    ans.textContent = "sqrt"; 
};
pow.onclick= function () {
    ans.textContent = "Pow"; 
};
btnmodulo.onclick= function () {
    ans.textContent = "%"; 
};
cancle.onclick= function () {
    ans.textContent = " "; 
};
devide.onclick= function () {
    ans.textContent = "/"; 
};
equ.onclick= function () {
    ans.textContent = "="; 
};
mul.onclick= function () {
    ans.textContent = "X"; 
};
minus.onclick= function () {
    ans.textContent = "-"; 
};
add.onclick= function () {
    ans.textContent = "+"; 
};
btn1.onclick= function () {
    ans.textContent = "1"; 
};

btn2.onclick = function () {
    ans.textContent = "2"
};
btn3.onclick = function () {
    ans.textContent = "3";
};
btn4.onclick = function () {
    ans.textContent = "4";
};
btn5.onclick = function () {
    ans.textContent = "5";
};
btn6.onclick = function () {
    ans.textContent = "6";
};
btn7.onclick = function () {
    ans.textContent = "7";
};
btn8.onclick = function () {
    ans.textContent = "8";
};
btn9.onclick = function () {
    ans.textContent = "9";
};
btn0.onclick = function () {
    ans.textContent = "0";
};







