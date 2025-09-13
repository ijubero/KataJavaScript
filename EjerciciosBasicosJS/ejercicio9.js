const numbers = [1, 2, 3, 5, 45, 37, 58];

function sumNumbers(numberList) {
    let numfinal = 0;
  numberList.forEach(numero => {
    numfinal = numfinal + numero;
 } );

 return numfinal;
};

console.log(sumNumbers(numbers));