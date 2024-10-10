const express = require ('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const database = require('./config/db');
const dotenv = require('dotenv');
const stepRoutes = require('../server/src/routes/stepRoute');

// load env
dotenv.config();


// import defined routes 
//const productRoutes = require('./src/Routes/products');


// express instance 
const app = express();




// define port to running server 
const port = process.env.PORT || 3000;


//enable cors
app.use(cors({
    origin: 'http://localhost:5173',
    credentials: true, 
  }));

// parse json data
app.use(express.json());
app.use(bodyParser.json());
app.use(express.urlencoded({ extended: false }));



// // using routes 
// app.use('/api',apiRouter);
//app.use(productRoutes);
//app.use('/api', userRoutes);

// using routes
app.use('/api', stepRoutes);



//default route
app.get('/', (req, res) => {
    res.send('Welcome to IOT');
});



// port listner
app.listen(port, () => {
    console.log(`Server running on http://localhost:${port}`);
   
});