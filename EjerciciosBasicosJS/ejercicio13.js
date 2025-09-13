const names = [
  'Peter',
  'Steve',
  'Tony',
  'Natasha',
  'Clint',
  'Logan',
  'Xabier',
  'Bruce',
  'Peggy',
  'Jessica',
  'Marc'
];
function nameFinder(arr, valor) {
    let encontrado = false;
  if (arr.includes(valor)){
    encontrado = true;
    return "Encontrado: " + encontrado + `, Posicion: ` + arr.indexOf(valor);
  } else {
    return encontrado;
  }
}

console.log(nameFinder(names, "Xabier"));
console.log(nameFinder(names, "Fernando"));