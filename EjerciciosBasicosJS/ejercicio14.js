const words = [
  'code',
  'repeat',
  'eat',
  'sleep',
  'code',
  'enjoy',
  'sleep',
  'code',
  'enjoy',
  'sleep',
  'code'
];
function repeatCounter(list) {
    const compt = {};
  list.forEach(element => {
    if (compt[element]){
        compt[element] += 1;
    } else {
        compt[element] = 1;
    }
  });

  return compt;
}

console.log(repeatCounter(words));