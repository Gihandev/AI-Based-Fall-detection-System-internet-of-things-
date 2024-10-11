
// const StepData = require('../models/step');

// // Function to handle receiving data from the ESP32
// exports.receiveData = async (req, res) => {
//   const { steps, fall } = req.body;

//   // Create a new document in MongoDB
//   const stepData = new StepData({ steps, fall });

//   try {
//     await stepData.save();
//     res.status(201).send('Data saved to MongoDB');
//   } catch (error) {
//     res.status(500).send('Error saving data: ' + error.message);
//   }
// };



const Step = require('../models/step');
const sendMail = require('../helpers/mail');

// exports.receiveStepData = async (req, res) => {
//   const { steps, fall } = req.body;

//   if (steps === undefined || fall === undefined) {
//     return res.status(400).json({ error: 'Invalid data' });
//   }

//   try {
//     const newStep = new Step({
//       steps: steps,
//       fall: fall,
//     });

//     // Save to database
//     await newStep.save();

//     // If a fall is detected, send an email alert
//     if (fall) {
//       await sendMail('alert@example.com', 'Fall Alert', `A fall has been detected after ${steps} steps.`);
//       console.log('Fall alert email sent.');
//     }

//     res.status(201).json({ message: 'Data saved successfully' });
//   } catch (error) {
//     res.status(500).json({ error: 'Server error' });
//   }
// };


exports.receiveData = async (req, res) => {
  const { steps, fall, independentFall } = req.body;

  console.log(`Received Data - Steps: ${steps}, Fall: ${fall}, Independent Fall: ${independentFall}`);

  // Save the data to MongoDB
  try {
      await saveData(steps, fall, independentFall);
      console.log('IoT data saved to MongoDB');

      // Define email content based on fall or step events
      let emailSubject, emailBody;

      if (fall || independentFall) {
          emailSubject = 'Fall Detected!';
          emailBody = `A fall has been detected.\n\nDetails:\nSteps: ${steps}\nFall detected: ${fall}\nIndependent Fall: ${independentFall}`;
      } else {
          emailSubject = 'Step Count Update';
          emailBody = `Current step count is: ${steps}. No fall detected.`;
      }

      // Email options
      const mailOptions = {
          from: process.env.MAIL, // sender address from .env
          to: 'yijoma5096@adambra.com', // recipient email (adjust as needed)
          subject: emailSubject,
          text: emailBody,
      };

      // Send email
      const emailResult = await sendMail(mailOptions);
      console.log('Email sent successfully:', emailResult);

      return res.status(200).send('Data received, saved to MongoDB, and email sent successfully');
  } catch (error) {
      console.error('Error saving data or sending email:', error);
      return res.status(500).send('Error processing data');
  }
};