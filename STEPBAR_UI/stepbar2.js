const btnL = document.querySelector(".btn-1");
const btnR = document.querySelector(".btn-2"); 
const lin1 = document.querySelector(".line");
const lin2 = document.querySelector(".line2");
const lin3 = document.querySelector(".line3");
const lin4 = document.querySelector(".line4");
const c2 = document.querySelector(".step2");
const c3 = document.querySelector(".step3");
const c4 = document.querySelector(".step4");
const c5 = document.querySelector(".step5");
const p1 = document.querySelector(".Next-1");
const p2 = document.querySelector(".Next-2");
const p3 = document.querySelector(".Next-3");
const p4 = document.querySelector(".Next-4");

let step = 0;

function click1() {
    lin1.style.backgroundColor = "green";
    btnL.style.backgroundColor = "blue";
    c2.style.border = "4px solid green";
    p1.textContent = "Step 1";
    c2.innerHTML = "&#x2713;";
}

function click2() {
    lin2.style.backgroundColor = "green";
    btnL.style.backgroundColor = "blue";
    c3.style.border = "4px solid green";
    p2.textContent = "Step 2";
    c3.innerHTML = "&#x2713;";
}

function click3() {
    lin3.style.backgroundColor = "green";
    btnL.style.backgroundColor = "blue";
    c4.style.border = "4px solid green";
    p3.textContent = "Step 3";
    c4.innerHTML = "&#x2713;";
}

function click4() {
    lin4.style.backgroundColor = "green";
    btnL.style.backgroundColor = "blue";
    c5.style.border = "4px solid green";
    p4.textContent = "End";
    c5.innerHTML = "&#x2713;";
}

function resetSteps() {
    lin1.style.backgroundColor = "lightgray";
    lin2.style.backgroundColor = "lightgray";
    lin3.style.backgroundColor = "lightgray";
    lin4.style.backgroundColor = "lightgray";
    c2.style.border = "4px solid lightgray";
    c3.style.border = "4px solid lightgray";
    c4.style.border = "4px solid lightgray";
    c5.style.border = "4px solid lightgray";
    c2.innerHTML = "&cross;";
    c3.innerHTML = "&cross;";
    c4.innerHTML = "&cross;";
    c5.innerHTML = "&cross;";
    p1.textContent = "";
    p2.textContent = "";
    p3.textContent = "";
    p4.textContent = "";
    btnR.style.backgroundColor = "blue";
}

btnL.onclick = function () {
    if (step == 0) {
        click1();
    } else if (step == 1) {
        click2();
    } else if (step == 2) {
        click3();
    } else if (step == 3) {
        click4();
    }
    step++;
};

btnR.onclick = function () {
    if (step > 0) {
        step--;
        resetSteps();
        if (step == 0) {
           resetSteps();
        } else if (step == 1) {
            click1();
        } else if (step == 2) {
            click1();
            click2();
        } else if (step == 3) {
            click1();
            click2();
            click3();
            
            
        }
        else if (step == 4) {
             click1();
            click2();
            click3();
            click4();
        }
       

    }
};



