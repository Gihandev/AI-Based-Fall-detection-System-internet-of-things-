const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const dotenv = require('dotenv');
const connectDB = require('./config/db');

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

// Endpoint to receive data
app.post('/receive-data', (req, res) => {
  const { steps, fall } = req.body;

  // Prepare the email details
  const mailOptions = {
      from: process.env.MAIL, 
      to: 'caregiver-email@example.com', 
      subject: 'Fall Detected Alert',   
      html: `
          <h3>Fall Detected!</h3>
          <p>A fall has been detected for the patient.</p>
          <p>Current Step Count: ${steps}</p>
          <p>Please check the patient immediately.</p>`
  };

  // Create a new Data instance
  const newData = new Data({ steps, fall });

  // Send email if fall detected
  if (fall === true) {
      transporter.sendMail(mailOptions, (error, info) => {
          if (error) {
              console.error(`Error: ${error}`);
              return res.status(500).json({ message: 'Error sending email' });
          }
          console.log('Email sent: ' + info.response);

          // Set the email and count
          newData.email = mailOptions.to;
          newData.emailCount += 1; 
      });
  }

  // Save to MongoDB
  newData.save()
      .then(() => {
          console.log(`Steps: ${steps}, Fall: ${fall}, Email: ${newData.email}, Email Count: ${newData.emailCount}`);
          res.status(200).json({ message: 'Data received successfully' });
      })
      .catch(err => {
          console.error(err);
          res.status(500).json({ message: 'Error saving data' });
      });
});


// Start the server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
