const mixedElements = [
  6,
  1,
  "Marvel",
  1,
  "hamburguesa",
  "10",
  "Prometeo",
  8,
  "Hola mundo",
];
function averageWord(list) {
    let suma = 0;
  list.forEach(elemento => {
    if (typeof elemento === "number") {
        suma = suma + elemento;
    }
    else if (typeof elemento === "string") {
        suma = suma + elemento.length;
    }
  });

  let promediofinal = suma/list.length;
  return promediofinal;
}

console.log(averageWord(mixedElements));