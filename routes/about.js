const express = require('express');
const router = express.Router();

router.get('/', (req, res) => {
  res.render('about', { title: 'Our Story — MAISON' });
});

module.exports = router;
