const Step = require('../models/step');
const { sendMail } = require('../helpers/mail');

// Controller to handle receiving IoT data
exports.receiveData = async (req, res) => {
  const { steps, fall, independentFall } = req.body;

  // Log the received data
  console.log(`Received Data - Steps: ${steps}, Fall: ${fall}, Independent Fall: ${independentFall}`);

  // Check for missing data
  if (steps === undefined || fall === undefined || independentFall === undefined) {
    return res.status(400).json({ error: 'Missing data fields' });
  }

  // Save the data to MongoDB
  try {
    const newStepData = new Step({
      steps,
      fall,
      independentFall
    });

    await newStepData.save();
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
      from: process.env.MAIL,  // sender address
      to: 'recipient@example.com',  // replace with actual recipient
      subject: emailSubject,
      text: emailBody,
    };

    // Send email
    const emailResult = await sendMail(mailOptions);
    console.log('Email sent successfully:', emailResult);

    res.status(200).send('Data received, saved to MongoDB, and email sent successfully');
  } catch (error) {
    console.error('Error saving data or sending email:', error);
    res.status(500).send('Server error: Failed to process data');
  }
};
