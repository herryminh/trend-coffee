const express = require('express');
const path = require('path');
const morgan = require('morgan');
const { engine } = require('express-handlebars'); // ⭐ FIX
const app = express();

const PDFDocument = require('pdfkit');
const port = process.env.PORT || 3000;
const methodOverride = require('method-override');
const session = require('express-session');

const slug = require('mongoose-slug-updater');
const hbsHelpers = require("../src/app/util/hbs-helpers.js");

const route = require('./rourtes/index.js');
const db = require('./config/db');

// connect DB
db.connect();

// middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));
app.use(morgan('combined'));
app.use(methodOverride('_method'));

app.use(session({
    secret: 'your_secret_key',
    resave: false,
    saveUninitialized: true,
    cookie: { secure: false }
}));

// handlebars engine + helpers
app.engine('hbs', engine({
    extname: '.hbs',
    helpers: hbsHelpers,
    helpers: {
        sum: (a, b) => a + b,
        eq: (a, b) => a === b,
        gte: (a, b) => a >= b,
        toString: (v) => v ? v.toString() : ''
    }
}));


app.set('view engine', 'hbs');
app.set('views', path.join(__dirname, 'resources', 'views'));

// favicon
app.get('/favicon.ico', (req, res) => res.status(204).end());

// routes
route(app);

// start server
app.listen(port, () => {
    console.log(`App listening at http://localhost:${port}`);
});