const mongoose  = require ("mongoose");

const stepSchema = new mongoose.Schema({
    steps: {
        type: Number,
        required: true,
    },
    fall: {
        type: Boolean,
        default: false,
    },
    independentFall: {
        type: Boolean,
        default: false,
    },
    timestamp: {
        type: Date,
        default: Date.now,
    },
});


const stepData = mongoose.model('steps',stepSchema);

module.exports = stepData;
