const PI = 3.14;
const calcbutton = document.getElementById("button");
const inputfield = document.getElementById("input-field");
const resultContainer = document.getElementById("result-container");
calcbutton.addEventListener ("click", listenerfunction);
    function listenerfunction() {
let radius = inputfield.value;
let area = PI * inputfield.value * radius
let circleFerence = 2 * PI * radius
let asdasd = inputfield.value / 2
resultContainer.innerHTML =`<p> Riņķa laukums ir: ${area} </p>
<p> Riņķa līnijas garums ir: ${circleFerence} </p>
<p> Izdalitā atbilde ir: ${asdasd}`
 }



