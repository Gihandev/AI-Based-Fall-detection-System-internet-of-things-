const mongoose = require("mongoose");

const DataSchema = new mongoose.Schema({
  steps: Number,
  fall: Boolean,
  email: String,
  emailCount: { type: Number, default: 0 },
  timestamp: { type: Date, default: Date.now },
});

const Data = mongoose.model("Data", DataSchema);

module.exports = Data;