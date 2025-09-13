const avengers = [
  "Hulk",
  "Thor",
  "Iron Man",
  "Captain A.",
  "Spiderman",
  "Captain M.",
];
function findLongestWord(stringList) {
    let masLarga = avengers[0];
    avengers.forEach(palabra => {
        if(palabra.length > masLarga.length) {
            masLarga = palabra;
        }
    });
    return masLarga;
}

console.log(findLongestWord(avengers));