const fantasticFour = [
  "La antorcha humana",
  "Mr. Fantástico",
  "La mujer invisible",
  "La cosa",
];

function swap(array, indice1, indice2) {
    let temp = array[indice1];
    array.splice(indice1, 1,  array[indice2]);
    array.splice(indice2, 1, temp);

    return array;
}

console.log(fantasticFour);
console.log(swap(fantasticFour, 0, 3));