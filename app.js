const express = require('express');
const morgan = require('morgan');
const cors = require('cors');

const userRouter = require('./routes/userRouter');
const postRouter = require('./routes/postRouter');

const app = express();


app.use(express.json());
app.use(cors());
app.use(morgan('dev'));



app.get('/', (req, res) => {
  res.json({ status: 'ok' });
});


app.use('/api/v1/users', userRouter);
app.use('/api/v1/posts', postRouter);

module.exports = app;
