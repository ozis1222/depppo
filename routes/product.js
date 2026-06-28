const express = require('express');
const router = express.Router();
const products = require('../data/products.json');

router.get('/:id', (req, res) => {
  const product = products.find(p => p.id === parseInt(req.params.id));
  if (!product) return res.status(404).render('404');
  const related = products
    .filter(p => p.category === product.category && p.id !== product.id)
    .slice(0, 4);
  res.render('product', { product, related, title: `${product.name} — MAISON` });
});

module.exports = router;
