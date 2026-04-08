const mongoose = require('mongoose');

const PetSchema = new mongoose.Schema({
  name: String,
  breed: String,   // 🐕 NEW
  dob: Date,       // 🎂 NEW
  area: String,
  location: {      // 📍 NEW
    lat: Number,
    lng: Number
  },
  justification: String,
  email: String,
  phone: String,
  type: String,
  imageUrl: String, // 🖼 NEW
  status: String
}, { timestamps: true });

module.exports = mongoose.model('Pet', PetSchema);