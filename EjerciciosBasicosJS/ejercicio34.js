const movies = [
  { title: 'Inception', duration: 148 },
  { title: 'The Dark Knight', duration: 152 },
  { title: 'Interstellar', duration: 169 },
  { title: 'Dunkirk', duration: 106 },
  { title: 'The Prestige', duration: 130 },
  { title: 'Memento', duration: 113 },
  { title: 'Batman Begins', duration: 140 },
  { title: 'The Dark Knight Rises', duration: 164 },
  { title: 'Tenet', duration: 150 },
  { title: 'Insomnia', duration: 118 }
];


function averageMovieDuration(movies) {
    let totalTime = 0;
    let average;
  for (const peli of movies) {
    totalTime += peli.duration;
  }

  average =  totalTime/movies.length;

  return average;
  
}

console.log(`El promedio de la duración total de la lista es de ${averageMovieDuration(movies)}`);