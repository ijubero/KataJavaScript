console.log(document);

//Crear lista que imprima las canciones
const albums = [
  "De Mysteriis Dom Sathanas",
  "Reign of Blood",
  "Ride the Lightning",
  "Painkiller",
  "Iron Fist",
];

const main = document.querySelector("main");
const ul = document.createElement("ul");
for (const elem of albums) {
    const li = document.createElement("li");
    li.textContent = elem;
    ul.appendChild(li);
}

main.appendChild(ul);