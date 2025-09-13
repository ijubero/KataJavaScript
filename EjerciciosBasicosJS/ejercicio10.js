const numbers = [12, 21, 38, 5, 45, 37, 6];
function average(numberList) {
   let numfinal = 0;
  numberList.forEach(numero => {
    numfinal = numfinal + numero;
 } );

   let promedio =  numfinal/numberList.length;

    return promedio;
}
console.log(average(numbers));