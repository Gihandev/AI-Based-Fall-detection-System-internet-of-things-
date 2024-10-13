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

// Endpoint to receive data
// app.post('/receive-data', (req, res) => {
//   const { steps, fall } = req.body;

//   // Prepare the email details
//   const mailOptions = {
//       from: process.env.MAIL, 
//       to: 'teniw27670@scarden.com', 
//       subject: 'Fall Detected Alert',   
//       html: `
//           <h3>Fall Detected!</h3>
//           <p>A fall has been detected for the patient.</p>
//           <p>Current Step Count: ${steps}</p>
//           <p>Please check the patient immediately.</p>`
//   };

//  // Create a new Data instance
//   const newData = new Data({ steps, fall });

//   // Save the email in the data instance
//   newData.email = mailOptions.to; // Save the email address

//   // Send email if fall detected
//   if (fall === true) {
//       transporter.sendMail(mailOptions, (error, info) => {
//           if (error) {
//               return console.log(`Error: ${error}`);
//           }
//           console.log('Email sent: ' + info.response);
//           newData.emailCount += 1;
//       });
//   }

//   // Save the data to MongoDB
//   newData.save()
//       .then(() => {
//           console.log(`Steps: ${steps}, Fall: ${fall}, Email: ${newData.email}`);
//           res.status(200).json({ message: 'Data received successfully' });
//       })
//       .catch(err => {
//           console.error(err);
//           res.status(500).json({ message: 'Error saving data' });
//       });
// });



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

// Start the server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
