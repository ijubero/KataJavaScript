function rollDice(caras) {
    number = Math.floor(Math.random() * caras) + 1;
    return number;
}

console.log(rollDice(7));