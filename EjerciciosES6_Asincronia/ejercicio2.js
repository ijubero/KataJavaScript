//PARTE 1//
const pointsList = [32, 54, 21, 64, 75, 43]
const copyArray = [...pointsList];
console.log(copyArray);

//PARTE 2//
const toy = {name: 'Bus laiyiar', date: '20-30-1995', color: 'multicolor'};
const copyObj = {...toy};
console.log(copyObj);

//PARTE 3//
const pointsList1 = [32, 54, 21, 64, 75, 43];
const pointsLis2 = [54,87,99,65,32];
const combinedArray = [...pointsList1, ...pointsLis2];
console.log(combinedArray);

//PARTE 4//
const toy1 = {name: 'Bus laiyiar', date: '20-30-1995', color: 'multicolor'};
const toyUpdate = {lights: 'rgb', power: ['Volar like a dragon', 'MoonWalk']}
const combinedObj = {...toy1, ...toyUpdate};
console.log(combinedObj);

//PARTE 5//
const colors = ['rojo', 'azul', 'amarillo', 'verde', 'naranja'];
const colorsDuplicated = [...colors];
colorsDuplicated.splice(2,1);
console.log(colors);
console.log(colorsDuplicated);