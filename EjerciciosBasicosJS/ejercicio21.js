const users = [
  { name: "Tony", years: 43 },
  { name: "Peter", years: 18 },
  { name: "Natasha", years: 14 },
  { name: "Bruce", years: 32 },
  { name: "Khamala", years: 16 },
];

const mayorEdad = {};
const menorEdad = {};
for (let i = 0; i < users.length; i++) {
    if (users[i].years >= 18) {
        mayorEdad[i] = users[i];
    }
    else {
        menorEdad[i] = users[i];
    }
}
console.log("Usuarios mayores de Edad: ");
console.log(mayorEdad);
console.log("Usuarios menores de Edad: ");
console.log(menorEdad);