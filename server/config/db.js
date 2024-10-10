const dotenv = require('dotenv');
const mongoose = require('mongoose');

//load env
dotenv.config();



// mongo url 
const DB_URL = process.env.MONGO_URL;

//mongoose.set('strictQuery', false);

//connect method 
mongoose.connect(DB_URL, { 
  useNewUrlParser: true,
  useUnifiedTopology: true,

})
  .then(() => {
    console.log('MongoDB Connected'); // console msgs
  })
  .catch((error) => {
    console.log('Db Connection Error', error);
  });