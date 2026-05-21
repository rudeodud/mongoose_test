const express = require('express');
const app = express();
const port = 5000;

require('dotenv').config(); // 최상단으로 이동

const mongoose = require('mongoose');
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('MongoDB connected...'))
  .catch(err => console.log(err));

app.get('/', (req, res) => res.send("Hello world"));

app.listen(port, () => console.log(`서버가 포트 ${port}에서 실행 중입니다!`));