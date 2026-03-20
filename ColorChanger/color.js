let btn = document.querySelector(".btn");
let main = document.querySelector('.main');
let max = 255;
let min = 0;

btn.onclick = function () {
    let num1;
    let num2;
    let num3;
    num1 = Math.floor(Math.random() * (max - min + 1)) + min;
    num2 = Math.floor(Math.random() * (max - min + 1)) + min;
    num3 = Math.floor(Math.random() * (max - min + 1)) + min;
    
    main.style.background = `rgb(${num1}, ${num2}, ${num3})`;
    btn.style.background = `rgb(${num1}, ${num2}, ${num3})`;
}
