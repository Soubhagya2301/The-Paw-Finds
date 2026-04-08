// Backfill pets for every image in server/images that doesn't already have a DB record.
require('dotenv').config({ path: './.env' });
const fs = require('fs');
const path = require('path');
const mongoose = require('mongoose');
const Pet = require('./Model/PetModel');

const imagesDir = path.join(__dirname, 'images');

async function run() {
  if (!process.env.mongooseURL) {
    console.error('mongooseURL missing in .env');
    process.exit(1);
  }

  const files = fs.readdirSync(imagesDir).filter((f) => !f.startsWith('.'));
  await mongoose.connect(process.env.mongooseURL);

  let inserted = 0;
  for (const [index, filename] of files.entries()) {
    const exists = await Pet.exists({ filename });
    if (exists) continue;

    const name = `Rescue-${index + 1}`;
    await Pet.create({
      name,
      type: 'Other',
      age: 'Unknown',
      area: 'Unknown',
      justification: 'Imported from local images folder.',
      email: 'support@pawfinds.com',
      phone: '9999999999',
      filename,
      imageUrl: `/images/${filename}`,
      status: 'Approved'
    });
    inserted += 1;
  }

  const total = await Pet.countDocuments();
  console.log(`Backfill complete. Added ${inserted} pets. Total pets: ${total}`);
  await mongoose.disconnect();
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
