const express = require('express');
const app = express();
const port = 5000;
const { User } = require("./models/User");
const bodyParser = require('body-parser');  

app.use(bodyParser.urlencoded({extended : true}));

app.use(bodyParser.json());
require('dotenv').config(); // 최상단으로 이동

const mongoose = require('mongoose');
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('MongoDB connected...'))
  .catch(err => console.log(err));

app.get('/', (req, res) => res.send("Hello world human"));

app.post('/register', async (req, res) => {
    try {
        const user = new User(req.body)
        await user.save()
        return res.status(200).json({ success: true })
    } catch(err) {
        return res.json({ success: false, err })
    }
})


app.listen(port, () => console.log(`서버가 포트 ${port}에서 실행 중입니다!`));