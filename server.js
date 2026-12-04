const express = require('express');
const path = require('path');
const petRoutes = require('./routes/petRoutes');

const app = express();

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

app.use(express.urlencoded({ extended: true }));
app.use(express.json());

app.use('/', petRoutes);

app.listen(3000, () => {
  console.log('Servidor rodando em http://localhost:3000');
});
