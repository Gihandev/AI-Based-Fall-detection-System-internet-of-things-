
const StepData = require('../models/step');

// Function to handle receiving data from the ESP32
exports.receiveData = async (req, res) => {
  const { steps, fall } = req.body;

  // Create a new document in MongoDB
  const stepData = new StepData({ steps, fall });

  try {
    await stepData.save();
    res.status(201).send('Data saved to MongoDB');
  } catch (error) {
    res.status(500).send('Error saving data: ' + error.message);
  }
};
