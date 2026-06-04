const express = require('express');
const path = require('path');
const morgan = require('morgan');
const { engine } = require('express-handlebars');

const app = express();
const port = process.env.PORT || 3000;

app.use('/bootstrap', express.static(path.join(__dirname, '..', 'node_modules', 'bootstrap', 'dist')));

app.use(morgan('combined'));

app.use(express.static(path.join(__dirname, 'public')));

app.engine('hbs', engine({
  extname: '.hbs',
}));
app.set('view engine', 'hbs');

app.set('views', path.join(__dirname, 'resources/views'));

app.get('/', (req, res) => {
    res.render('home');
});
app.get('/revenue', (req, res) => {
    res.render('revenue');
});
app.get('/expenses', (req, res) => {
    res.render('expenses');
});

app.listen(port, () => {
    console.log(`Server đang chạy trên http://localhost:${port}`);
});