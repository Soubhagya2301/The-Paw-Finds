const mongoose = require('mongoose');
const Pet = require('./models/Pet');

mongoose.connect('mongodb://localhost:27017/yourDB');

// Data lists
const dogBreeds = ["Labrador", "Beagle", "Pug", "German Shepherd"];
const catBreeds = ["Persian", "Siamese", "Bengal"];
const names = ["Tommy","Bella","Rocky","Luna","Max","Milo"];

const locations = [
  { area: "Bangalore", lat: 12.9716, lng: 77.5946 },
  { area: "Hyderabad", lat: 17.3850, lng: 78.4867 },
  { area: "Chennai", lat: 13.0827, lng: 80.2707 }
];

const statuses = ["approved","pending","rejected"];

function getRandom(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

// Random DOB
function randomDOB() {
  const start = new Date(2015, 0, 1);
  const end = new Date();
  return new Date(start.getTime() + Math.random() * (end - start));
}

// Image
function getImage(type) {
  return type === "Dog"
    ? "https://source.unsplash.com/400x300/?dog"
    : "https://source.unsplash.com/400x300/?cat";
}

// Generate data
function generatePets(count) {
  const pets = [];

  for (let i = 0; i < count; i++) {
    const type = Math.random() > 0.5 ? "Dog" : "Cat";
    const loc = getRandom(locations);

    pets.push({
      name: getRandom(names),
      breed: type === "Dog" ? getRandom(dogBreeds) : getRandom(catBreeds),
      dob: randomDOB(),
      area: loc.area,
      location: {
        lat: loc.lat,
        lng: loc.lng
      },
      justification: "Healthy and friendly pet",
      email: `user${i}@gmail.com`,
      phone: `9${Math.floor(100000000 + Math.random() * 900000000)}`,
      type,
      imageUrl: getImage(type),
      status: getRandom(statuses)
    });
  }

  return pets;
}

const data = generatePets(120);

Pet.insertMany(data)
  .then(() => {
    console.log("✅ 100+ pets inserted");
    mongoose.disconnect();
  })
  .catch(err => console.log(err));