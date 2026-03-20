let rock = document.querySelector(".rock");
let scissor = document.querySelector(".scissor");
let paper = document.querySelector(".paper");

let youscr = document.querySelector(".youscr p");
let compscr = document.querySelector(".compscr p");
let final = document.querySelector(".final");

let max = 3;
let min = 1;
let countyou = 0;
let countcomp = 0;

let genraterandom = function () {
    let num = Math.floor(Math.random() * (max - min + 1)) + min;
    return num;
};

let scrOfComputer = function () {
    let compResult;
    let randomNum = genraterandom();
    if (randomNum === 1) {
        compResult = "Stone";
    } else if (randomNum === 2) {
        compResult = "Paper";
    } else if (randomNum === 3) {
        compResult = "Scissor";
    }
    return compResult;
};

let play = function (youresult) {
    let compResult = scrOfComputer();
    if (youresult === compResult) {
        final.textContent = "The Game is Draw!";
    }
    else if (youresult === "Stone" && compResult === "Paper") {
        final.textContent = "You lost! Paper beats Stone";
        countcomp++;
    }
    else if (youresult === "Stone" && compResult === "Scissor") {
        final.textContent = "You Win! Stone beats Scissor";
        countyou++;
    }
    else if (youresult === "Paper" && compResult === "Scissor") {
        final.textContent = "You lost! Scissor beats Paper";
        countcomp++;
    }
    else if (youresult === "Paper" && compResult === "Stone") {
        final.textContent = "You Win! Paper beats Stone";
        countyou++;

    }
    else if (youresult === "Scissor" && compResult === "Stone") {
        final.textContent = "You lost! Stone beats Scissor";
        countcomp++;
    }
    else if (youresult === "Scissor" && compResult === "Paper") {
        final.textContent = "You Win! Scissor beats Paper";
        countyou++;
    }

    youscr.textContent = countyou;
    compscr.textContent = countcomp;
};

rock.addEventListener("dblclick", () => {
    play("Stone");
});
paper.addEventListener("dblclick", () => {
    play("Paper");
});
scissor.addEventListener("dblclick", () => {
    play("Scissor");
});
















