console.log(document);

//Seleccionamos el elemento imagen para ponerlo en una variable
const imagen = document.querySelector('.random-image');

//Generamos un numero aleatorio para elegir al pokemon
const aleatorio = Math.floor(Math.random() * 151) + 1;

//Añadimos el numero al final de la URL ya que cada pokemon acaba la URL con su ID
const APU_URL = 'https://pokeapi.co/api/v2/pokemon/' + aleatorio;

//Pasamos la URL
fetch(APU_URL)

//Creamos el array de objetos con json
.then(respuesta => respuesta.json())
.then(datos => {
    //Elegimos la imagen que queremos ya que la API nos daba varias imagenes de cada pokemon y la ponemos en el atributo src de img
    imagen.src = datos.sprites.other["official-artwork"].front_default;
})