const express = require('express');
const path = require('path');
const app = express();

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(express.static(path.join(__dirname, 'public')));
app.use(express.json());

const homeRouter = require('./routes/home');
const shopRouter = require('./routes/shop');
const productRouter = require('./routes/product');
const cartRouter = require('./routes/cart');
const aboutRouter = require('./routes/about');

app.use('/', homeRouter);
app.use('/shop', shopRouter);
app.use('/product', productRouter);
app.use('/cart', cartRouter);
app.use('/about', aboutRouter);

app.use((req, res) => {
  res.status(404).render('404');
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
