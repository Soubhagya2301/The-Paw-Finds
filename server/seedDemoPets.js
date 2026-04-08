// Seed a handful of demo pets into MongoDB so the UI never looks empty.
require('dotenv').config({ path: './.env' });
const mongoose = require('mongoose');
const Pet = require('./Model/PetModel');

const demoPets = [
  { name: 'Sheru', type: 'Dog', age: '10 months', area: 'Bangalore, KA', imageUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQHQbrbjlAV8XUdtGZvQ_oUjvORHeir9LVTbQ&s' },
  { name: 'Moti', type: 'Dog', age: '1 year', area: 'Delhi, DL', imageUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRz3fH2Tq5Dg82QW-W4XujyM7sp-LCaRP3a3A&s' },
  { name: 'Golu', type: 'Dog', age: '6 months', area: 'Chennai, TN', imageUrl: 'https://rottweiller.org/wp-content/uploads/2026/03/blogpro1.png' },
  { name: 'Raja', type: 'Dog', age: '9 months', area: 'Kolkata, WB', imageUrl: 'https://rottweiller.org/wp-content/uploads/2026/03/blogpro3.png' },
  { name: 'Chiku', type: 'Cat', age: '7 months', area: 'Mumbai, MH', imageUrl: 'https://www.puppiezo.com/wp-content/uploads/2025/03/PERSIAN-CAT-1.jpg' },
  { name: 'Mishti', type: 'Cat', age: '5 months', area: 'Delhi, DL', imageUrl: 'https://persiancatcorner.com/wp-content/uploads/2018/09/Cute-Persian-Kitten-e1537133479384.jpg' },
  { name: 'Snowy', type: 'Rabbit', age: '6 months', area: 'Bengaluru, KA', imageUrl: 'https://cdn.creatures.com/fef/325/eb3/9401a.jpeg' },
  { name: 'Mithu', type: 'Rabbit', age: '7 months', area: 'Pune, MH', imageUrl: 'https://everbreed.com/wp-content/uploads/2025/04/1-12.jpg' },
  { name: 'Pari', type: 'Bird', age: '6 months', area: 'Pune, MH', imageUrl: 'https://cdn.shopify.com/s/files/1/0565/8021/0861/files/alexandrine-parakeet.jpg?v=1747130830' },
  { name: 'Jalebi', type: 'Fish', age: '3 months', area: 'Ahmedabad, GJ', imageUrl: 'https://cdn.salla.sa/XGQz/6274553d-07cc-4e7a-a055-12b8b6a82d11-1000x752.21238938053-8P7DdIRirMVw0TUKCNmno6sX0lYoYo5dRDG166PF.jpg' }
];

async function run() {
  if (!process.env.mongooseURL) {
    console.error('mongooseURL missing in .env');
    process.exit(1);
  }
  await mongoose.connect(process.env.mongooseURL);

  for (const pet of demoPets) {
    await Pet.updateOne(
      { name: pet.name, type: pet.type },
      {
        $set: {
          ...pet,
          justification: pet.justification || 'Friendly and healthy.',
          email: pet.email || 'demo@pawfinds.com',
          phone: pet.phone || '9999999999',
          status: 'Approved'
        }
      },
      { upsert: true }
    );
  }

  const count = await Pet.countDocuments();
  console.log('Seed complete. Total pets:', count);
  await mongoose.disconnect();
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
