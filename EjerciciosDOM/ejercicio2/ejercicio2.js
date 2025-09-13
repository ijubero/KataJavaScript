console.log(document);

//Crear un elemento
const divVacio = document.createElement("div");
document.body.appendChild(divVacio);

//Crear un elemento con otro elemento dentro
const divP = document.createElement("div");
const p = document.createElement("p");
p.textContent = "Hola, soy el nuevo p";
divP.appendChild(p);
document.body.appendChild(divP);

//Crear un div con 6 p a partir de un loop
const divNuevoP = document.createElement("div");
for (let i = 1; i <= 6; i++) {
  const p = document.createElement("p");
  p.textContent = `Soy el p número ${i}`;
  divNuevoP.appendChild(p);
}
document.body.appendChild(divNuevoP);

//Insertar una p
const pNueva = document.createElement("p");
pNueva.textContent = `Soy dinámico!`;
document.body.appendChild(pNueva);

//Insertar texto en el h2 con clase .fn-insert-here
//creo una variable que seleccione el elemento y luego le añado el texto
const h2 = document.querySelector("h2.fn-insert-here");
h2.textContent = "Wubba Lubba dub dub";

//crear lista ul a partir de un array
const apps = ["Facebook", "Netflix", "Instagram", "Snapchat", "Twitter"];
const lista = document.createElement("ul");
for (const app of apps) {
  const elem = document.createElement("li");
  elem.textContent = app;
  lista.appendChild(elem);
}
document.body.appendChild(lista);

//Eliminar nodos clase .fn-remove-me
const eliminar = document.querySelectorAll(".fn-remove-me");
for (let i = 0; i < eliminar.length; i++) {
  eliminar[i].remove();
}

//Insertar elemetno entre otros elementos
const divs = document.querySelectorAll("div");
const pEntreDiv = document.createElement("p");
pEntreDiv.textContent = `Voy en medio`;
document.body.insertBefore(pEntreDiv, divs[1]);

//Insertar p con texto dentro de div
const divsIn = document.querySelectorAll("div.fn-insert-here");
for (const div of divsIn) {
  const pIn = document.createElement("p");
  pIn.textContent = `Voy dentro`;
  div.appendChild(pIn);
}
