const express = require('express');
const path = require('path');
const morgan = require('morgan');
const handlebars = require('express-handlebars');
const app = express();
const port = process.env.PORT || 3000;

app.use(morgan('combined'));



app.engine('handlebars', handlebars());
app.set('view engine', 'handlebars');

app.use('views', path.join(__dirname, 'resources/views'));

app.get('/', (req, res) => {
  res.render('home');
});

app.listen(port, () => {
  console.log(`Server đang chạy trên http://localhost:${port}`);
});