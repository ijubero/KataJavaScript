console.log(document);

//Guardamos en una variable los elementos del html
const characterName = document.getElementById('character-list');
const imagenes = document.querySelector('.character-image');

//Pide los datos de la API
fetch('https://thronesapi.com/api/v2/Characters')
//nos devuelve un objeto y json lo convierte en un array de objetos
  .then(respuesta => respuesta.json())
  //Nos da un array de personajes, cada cosa que se quiera hacer con los personajes va aqui
  .then(datos => {
    //Recorremos todos los personajes, creando un option para cada uno y ponerlos en el select
    datos.forEach(character => {
    const option = document.createElement('option');
    //Ponemos el nombre para que aparezca
    option.textContent = character.fullName;
    //guarda la URL de las imagenes en el atributo value
    option.value = character.imageUrl;
    characterName.appendChild(option);
});
      console.log(datos);
  })
  //Muestra los errores que aparezcan
  .catch(error => console.error(error));


//Evento de cambio cuando el usuario cambia de seleccion

characterName.addEventListener('change', function() {
    //Actualiza la imagen 
    imagenes.src = characterName.value;
})
