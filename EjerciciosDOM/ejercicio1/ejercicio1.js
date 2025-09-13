
//Muestra archivo html
console.log(document);

//Muestra el boton por consola
const boton = document.querySelector(".showme");
console.log("1.1 ->", boton);

//Muestra el h1 con Id #pillado
const h1Pillado = document.querySelector("#pillado");
console.log("1.2 ->", h1Pillado );

//Muestra todos los p
const p = document.querySelectorAll("p");
console.log("1.3 -> ", p);

//Muestra elementos con classe pokemon
const pokemon = document.querySelectorAll(".pokemon");
console.log("1.4 -> ", pokemon);

//Muestra todos los elementos con atributo data-function="testMe"
const attr = document.querySelectorAll(`[data-function="testMe"]`);
console.log("1.5 -> ", attr);

//Muestra el tercer personaje con atributo data-function="testMe"
const thirdPers = attr[2];
console.log("1.6 -> ", thirdPers);
    
