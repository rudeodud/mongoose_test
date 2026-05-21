const express = require('express');
const app = express();
const port = 5000;

const mongoose = require('mongoose');
mongoose.connect('mongodb+srv://admin:rudeodud1234@cluster1.uemut1f.mongodb.net/')
  .then(() => console.log('MongoDB connected...'))
  .catch(err => console.log(err));

app.get('/', (req, res) => res.send("Hello world"));

app.listen(port, () => console.log(`서버가 포트 ${port}에서 실행 중입니다!`));