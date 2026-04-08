// Seed birds, rabbits, fish, and other pets with safe defaults.
require('dotenv').config({ path: './.env' });
const mongoose = require('mongoose');
const Pet = require('./Model/PetModel');

const pets = [
  // Birds
  {
    name: 'Pari',
    type: 'Bird',
    age: '6 months',
    area: 'Pune, MH',
    imageUrl: 'https://cdn.shopify.com/s/files/1/0565/8021/0861/files/alexandrine-parakeet.jpg?v=1747130830',
  },
  {
    name: 'Sky',
    type: 'Bird',
    age: '8 months',
    area: 'Delhi, DL',
    imageUrl: 'https://happypetproduction.s3.ap-south-1.amazonaws.com/public_assets/bird-module/conure.webp',
  },
  // Rabbits
  {
    name: 'Snowy',
    type: 'Rabbit',
    age: '6 months',
    area: 'Bengaluru, KA',
    imageUrl: 'https://cdn.creatures.com/fef/325/eb3/9401a.jpeg',
  },
  {
    name: 'Mochi',
    type: 'Rabbit',
    age: '7 months',
    area: 'Pune, MH',
    imageUrl: 'https://everbreed.com/wp-content/uploads/2025/04/1-12.jpg',
  },
  // Fish
  {
    name: 'Jalebi',
    type: 'Fish',
    age: '3 months',
    area: 'Ahmedabad, GJ',
    imageUrl: 'https://cdn.salla.sa/XGQz/6274553d-07cc-4e7a-a055-12b8b6a82d11-1000x752.21238938053-8P7DdIRirMVw0TUKCNmno6sX0lYoYo5dRDG166PF.jpg',
  },
  {
    name: 'Nemo',
    type: 'Fish',
    age: '4 months',
    area: 'Mumbai, MH',
    imageUrl: 'https://thumbs.dreamstime.com/b/clown-fish-3760092.jpg',
  },
  // Other
  {
    name: 'Gauri',
    type: 'Other',
    age: '2 years',
    area: 'Bengaluru, KA',
    imageUrl: 'https://www.petsfolio.com/in/wp-content/uploads/2025/03/Sheltering-Punganur-Cows-in-Rainy-Season-Best-Practices-min.png',
  },
  {
    name: 'Kamdhenu',
    type: 'Other',
    age: '3 years',
    area: 'Ahmedabad, GJ',
    imageUrl: 'https://healthacation.com/wp-content/uploads/2020/06/Punganur-Cattle01.jpg',
  },
];

async function run() {
  if (!process.env.mongooseURL) {
    console.error('mongooseURL missing in .env');
    process.exit(1);
  }
  await mongoose.connect(process.env.mongooseURL);

  for (const pet of pets) {
    await Pet.updateOne(
      { name: pet.name, type: pet.type },
      {
        $set: {
          ...pet,
          justification: 'Friendly and healthy.',
          email: 'support@pawfinds.com',
          phone: '9999999999',
          status: 'Approved',
        },
      },
      { upsert: true },
    );
  }

  const count = await Pet.countDocuments();
  console.log('Seeded birds/rabbits/fish/other. Total pets:', count);
  await mongoose.disconnect();
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
