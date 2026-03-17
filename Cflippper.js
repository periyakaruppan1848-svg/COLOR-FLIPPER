// Get elements
let button = document.getElementById("bttn");
let textcolor = document.getElementById("color");
let wraap = document.getElementById("wrap");

// Hexadecimal values for color generation
const hexcolor = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, "A", "B", "C", "D", "E", "F"]

// Change color when button is clicked
button.addEventListener('click', function () {
    let hexa = "#";

    // Generate 6 random hex values
    for (let c = 1; c <= 6; c++) {
        hexa += randomallcolor()
    }

    wraap.style.backgroundColor = hexa;
    textcolor.innerHTML = hexa;
})

// Return a random hex value
function randomallcolor() {
    let randomindex = Math.floor(Math.random() * 16)
    return hexcolor[randomindex]
}