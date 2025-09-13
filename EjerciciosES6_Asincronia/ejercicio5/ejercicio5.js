const streamers = [
	{name: 'Rubius', age: 32, gameMorePlayed: 'Minecraft'},
	{name: 'Ibai', age: 25, gameMorePlayed: 'League of Legends'},
	{name: 'Reven', age: 43, gameMorePlayed: 'League of Legends'},
	{name: 'AuronPlay', age: 33, gameMorePlayed: 'Among Us'}
];

const input = document.querySelector('input');

input.addEventListener("focus", function() {
    const valor = input.value;
    const filtro = streamers.filter(streamer => streamer.name.includes(valor));
    console.log(filtro);
})

