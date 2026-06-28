const express = require('express');
const router = express.Router();
const products = require('../data/products.json');

router.get('/', (req, res) => {
  const newArrivals = products.filter(p => p.isNew).slice(0, 8);
  res.render('home', { newArrivals, title: 'MAISON — Women\'s Fashion' });
});

module.exports = router;
