const express = require('express');
const { allPets } = require('../Controller/PetController');

const router = express.Router();

// Public read-only endpoint to fetch all pets without auth.
router.get('/allPets', (req, res) => allPets(null, req, res));

module.exports = router;
