const express = require('express');
const router = express.Router();
const products = require('../data/products.json');

router.get('/', (req, res) => {
  let filtered = [...products];
  const { category, size, color, minPrice, maxPrice, sort } = req.query;

  if (category) filtered = filtered.filter(p => p.category === category);
  if (size) filtered = filtered.filter(p => p.sizes.includes(size.toUpperCase()));
  if (color) filtered = filtered.filter(p => p.colors.includes(color));
  if (minPrice) filtered = filtered.filter(p => p.price >= Number(minPrice));
  if (maxPrice) filtered = filtered.filter(p => p.price <= Number(maxPrice));

  if (sort === 'price-asc') filtered.sort((a, b) => a.price - b.price);
  else if (sort === 'price-desc') filtered.sort((a, b) => b.price - a.price);
  else if (sort === 'bestsellers') filtered.sort((a, b) => b.bestseller - a.bestseller);
  else filtered.sort((a, b) => b.isNew - a.isNew);

  const page = parseInt(req.query.page) || 1;
  const perPage = 9;
  const total = filtered.length;
  const totalPages = Math.ceil(total / perPage);
  const paginated = filtered.slice((page - 1) * perPage, page * perPage);

  res.render('shop', {
    products: paginated,
    total,
    page,
    totalPages,
    query: req.query,
    title: 'Shop — MAISON'
  });
});

module.exports = router;
