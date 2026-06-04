const express = require('express');
const morgan = require('morgan');
const exphbs = require('express-handlebars');
const app = express();
const port = process.env.PORT || 3000;

app.use(morgan('combined'));


app.get('/', (req, res) => {
  res.send('Xin chào từ Express!');
});

app.listen(port, () => {
  console.log(`Server đang chạy trên http://localhost:${port}`);
});