const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const dotenv = require('dotenv');
const connectDB = require('./config/db');
const nodemailer = require('nodemailer');

// Import model
const Data = require('./src/models/data');

// Load env
dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000; 



// Enable CORS
app.use(cors({
  origin: 'http://localhost:5173', 
  credentials: true,
}));

// Middleware
app.use(express.json());


// Default route
app.get('/', (req, res) => {
  res.send('Welcome to IoT');
});


// Configure Nodemailer for sending emails
const transporter = nodemailer.createTransport({
  service: 'gmail', 
  auth: {
      user: process.env.MAIL, // Sender email
      pass: process.env.MAIL_KEY // Sender email password or app password
  }
});


app.post('/receive-data', async (req, res) => {
  try {
    const { steps, fall } = req.body;

    // Create a new Data instance
    const newData = new Data({ steps, fall, email: '', emailCount: 0 });

    // Prepare the email details
    const mailOptions = {
      from: process.env.MAIL,
      to: 'eakushan2000@gmail.com',
      subject: 'Fall Detected Alert',
      html: `
        <h3>Fall Detected!</h3>
        <p>A fall has been detected for the patient.</p>
        <p>Current Step Count: ${steps}</p>
        <p>Please check the patient immediately.</p>
      `
    };

    // Send email if fall is detected
    if (fall) {
      const info = await transporter.sendMail(mailOptions);
      console.log('Email sent: ' + info.response);

      // Update email and count
      newData.email = mailOptions.to;
      newData.emailCount += 1; 
    }

    // Save the data to MongoDB
    await newData.save();
    console.log(
      `Steps: ${steps}, Fall: ${fall}, Email: ${newData.email}, Email Count: ${newData.emailCount}`
    );

    res.status(200).json({ message: 'Data received and saved successfully.' });
  } catch (error) {
    console.error('Error:', error);
    res.status(500).json({ message: 'Error saving data.' });
  }
});

// Endpoint to fetch all saved data
app.get('/get-data', async (req, res) => {
  try {
    const data = await Data.find();
    res.status(200).json(data);
  } catch (error) {
    console.error('Error fetching data:', error);
    res.status(500).json({ message: 'Error fetching data.' });
  }
});


// Start the server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});

