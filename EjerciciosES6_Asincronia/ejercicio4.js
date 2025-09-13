//PARTE 1//
const ages = [22, 14, 24, 55, 65, 21, 12, 13, 90];

const mas18 = ages.filter(age => age > 18);
console.log(mas18);

//PARTE 2//
const ages1 = [22, 14, 24, 55, 65, 21, 12, 13, 90];
const par = ages1.filter(age => age % 2 === 0);
console.log(par); 

//PARTE 3//
const streamers = [
	{name: 'Rubius', age: 32, gameMorePlayed: 'Minecraft'},
	{name: 'Ibai', age: 25, gameMorePlayed: 'League of Legends'},
	{name: 'Reven', age: 43, gameMorePlayed: 'League of Legends'},
	{name: 'AuronPlay', age: 33, gameMorePlayed: 'Among Us'}
];

const lol = streamers.filter(streamer => streamer.gameMorePlayed === 'League of Legends');
console.log(lol);

//PARTE 4//
const streamers1 = [
	{name: 'Rubius', age: 32, gameMorePlayed: 'Minecraft'},
	{name: 'Ibai', age: 25, gameMorePlayed: 'League of Legends'},
	{name: 'Reven', age: 43, gameMorePlayed: 'League of Legends'},
	{name: 'AuronPlay', age: 33, gameMorePlayed: 'Among Us'}
];

const u = streamers1.filter(streamer => streamer.name.includes('u'));
console.log(u);

//PARTE 5//
const legends = streamers1.filter(streamer => streamer.gameMorePlayed.includes('Legends'));

for (let i = 0; i < legends.length; i++) {
    if (legends[i].age > 35) {
        legends[i].gameMorePlayed = legends[i].gameMorePlayed.toUpperCase();
    }
}
console.log(legends);