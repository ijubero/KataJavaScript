const mainCharacters = [
  "Luke",
  "Leia",
  "Han Solo",
  "Chewbacca",
  "Rey",
  "Anakin",
  "Obi-Wan",
];

function findArrayIndex(array, text) {
  if (array.includes(text)) {
    return array.indexOf(text);
  }
}

console.log(mainCharacters);

function removeItem(array, text) {
  if (array.includes(text)) {
    let index = findArrayIndex(array, text);
    array.splice(index, 1);
    return array;
  }
  return `This text is not listed.`;
}

console.log(removeItem(mainCharacters, "Anakin"));
