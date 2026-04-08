const mongoose = require('mongoose');

const PetSchema = new mongoose.Schema({
  name: String,
  breed: String, 
  dob: Date,      
  age: String,
  area: String,
  location: {   
    lat: Number,
    lng: Number
  },
  justification: String,
  email: String,
  phone: String,
  type: String,
  imageUrl: String,
  // Stored filename on disk (server/images); keeps legacy imageUrl usable too.
  filename: String,
  status: String
}, { timestamps: true });

module.exports = mongoose.model('Pet', PetSchema);
