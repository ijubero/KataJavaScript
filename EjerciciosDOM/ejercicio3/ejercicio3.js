console.log(document);

//Muestra una lista con elemetnos del array
const countries = ["Japón", "Nicaragua", "Suiza", "Australia", "Venezuela"];
const lista = document.createElement("ul");
for (const pais of countries) {
  const elem = document.createElement("li");
  elem.textContent = pais;
  lista.appendChild(elem);
}
document.body.appendChild(lista);

//Eliminar elemento a partir de clase
const eliminar = document.querySelector(".fn-remove-me");
eliminar.remove();

//Crear una lista denreo de un elemento con clase
const cars = ["Mazda 6", "Ford fiesta", "Audi A4", "Toyota corola"];
const divList = document.querySelector(`[data-function="printHere"]`);
const lista2 = document.createElement("ul");
for (const coche of cars) {
  const elem = document.createElement("li");
  elem.textContent = coche;
  lista2.appendChild(elem);
}
divList.appendChild(lista2);

//A partir de un array de objetos crear un h4 por el nombre y un img para la imagen
const countries2 = [
  { title: "Random title", imgUrl: "https://picsum.photos/300/200?random=1" },
  { title: "Random title", imgUrl: "https://picsum.photos/300/200?random=2" },
  { title: "Random title", imgUrl: "https://picsum.photos/300/200?random=3" },
  { title: "Random title", imgUrl: "https://picsum.photos/300/200?random=4" },
  { title: "Random title", imgUrl: "https://picsum.photos/300/200?random=5" },
];

for (const pais of countries2) {
  const div = document.createElement("div");
  const h4 = document.createElement("h4");
  h4.textContent = pais.title;
  div.appendChild(h4);
  const img = document.createElement("img");
  img.src = pais.imgUrl;
  div.appendChild(img);
  document.body.appendChild(div);
}

//Crear boton que elimine el elemento de la serie de divs
const boton = document.createElement("button");
boton.textContent = "Eliminar último div";
document.body.appendChild(boton);
const RemoveLastDiv = () => {
  const divs = document.querySelectorAll("div");
  const ultimoDiv = divs[divs.length - 1];
  if (ultimoDiv) {
    ultimoDiv.remove();
  }
};
boton.addEventListener("click", RemoveLastDiv);

//Crear un boton para cada div
const divs = document.querySelectorAll("div");
for (const div of divs) {
  const boton = document.createElement("button");
  boton.textContent = "Eliminar div"; // ponerle texto al botón
  div.appendChild(boton);
  const RemoveLastDiv = () => {
    div.remove();
  }
  boton.addEventListener("click", RemoveLastDiv);
}
