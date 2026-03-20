document.addEventListener("DOMContentLoaded", function() {
    // Select all the box elements and store them in an array
    const boxes = [
        document.querySelector("#box-1"),
        document.querySelector("#box-2"),
        document.querySelector("#box-3"),
        document.querySelector("#box-4"),
        document.querySelector("#box-5"),
        document.querySelector("#box-6"),
        document.querySelector("#box-7"),
        document.querySelector("#box-8"),
        document.querySelector("#box-9")
    ];

    const choices = {
        choice1: "X",
        choice2: "O"
    };

    let play1;
    let play2;

    // Generate a random number between 1 and 9
    let max = 9;
    let min = 1;
    let comp = Math.floor(Math.random() * (max - min + 1)) + min;

    // Set the text content of the randomly selected box
    boxes[comp - 1].textContent = choices.choice1; // or choices.choice2, depending on your logic

    console.log(comp);

});

    







//Reset Btn
const btn = document.querySelector(".btn");
btn.onclick = function() {
    location.reload();
};
