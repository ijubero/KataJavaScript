console.log(document);

//Añadir boton que ejecute un console.log con la informacion del evento
const boton = document.querySelector("#btnToClick");
boton.addEventListener ("click", (event) => {
    console.log(event);
});

//Evento focus que ejecute console.log con el valor del input
const input1 = document.querySelector(".focus");
input1.addEventListener("focus", () => {
    console.log(input1.value);
});

//Evento input que ejecute console.log con el valor del input
const input2 = document.querySelector(".value");
input2.addEventListener("input", () => {
    console.log(input2.value);
});