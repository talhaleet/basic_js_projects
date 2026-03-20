const btn1 = document.querySelector('.btn1');
const btn2 = document.querySelector('.btn2');
const btn3 = document.querySelector('.btn3');
const Ans = document.querySelector('.ans');
let i = 0;
btn1.onclick = function () {
    
    i++;
    Ans.textContent = i;
}

btn2.onclick = function () {
    if(i>0)
    i--;
    Ans.textContent = i;
    if (i < 0) {
        i = 0;
    }
    
}
btn3.onclick = function () {
   
    
    i+= 2;
    Ans.textContent = i;

}
