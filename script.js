const body = document.body;
const white = document.getElementById("white");
white.addEventListener("click", function () {
    body.style.backgroundColor = 'white'
    body.style.color = 'black';
});
const black = document.getElementById("black");
black.addEventListener("click", function () {
    body.style.backgroundColor = 'black';
    body.style.color = 'white';
});
const input = document.querySelector(".inpt");
const paragraph = document.querySelectorAll(".prg");
input.addEventListener("keyup", function () {
    for (i = 0; i < paragraph.length; i++) {
        paragraph[i].innerText = input.value;
    }
});