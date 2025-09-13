//PARTE 1//
const exams = [
    {name: 'Yuyu Cabeza Crack', score: 5},
    {name: 'Maria Aranda Jimenez', score: 1},
    {name: 'Cristóbal Martínez Lorenzo', score: 6},
    {name: 'Mercedez Regrera Brito', score: 7},
    {name: 'Pamela Anderson', score: 3},
    {name: 'Enrique Perez Lijó', score: 6},
    {name: 'Pedro Benitez Pacheco', score: 8},
    {name: 'Ayumi Hamasaki', score: 4},
    {name: 'Robert Kiyosaki', score: 2},
    {name: 'Keanu Reeves', score: 10}
];

const suma = exams.reduce((compt, exam) => compt + exam.score, 0);
console.log(suma);

//PARTE 2//
const approved = exams.filter(exam => exam.score > 4);
const sumApproved = approved.reduce((acc, exam) => acc + exam.score, 0);
console.log(sumApproved);

//PARTE 3//
const average = exams.reduce((compt, exam) => compt + exam.score, 0)/exams.length;
console.log(average);