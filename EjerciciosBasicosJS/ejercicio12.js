const duplicates = [
  'sushi',
  'pizza',
  'burger',
  'potatoe',
  'pasta',
  'ice-cream',
  'pizza',
  'chicken',
  'onion rings',
  'pasta',
  'soda'
];
function removeDuplicates(list) {
    const nuevoArray = [];
  list.forEach(element => {
    if (!nuevoArray.includes(element)){
        nuevoArray.push(element);
    }
  });
  return nuevoArray;
}

console.log(removeDuplicates(duplicates));