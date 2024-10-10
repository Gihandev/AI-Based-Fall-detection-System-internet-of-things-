const mongoose  = require ("mongoose");

const stepSchema = new mongoose.Schema({
    steps: {
        type: Number,
        required: true
    },
    Fall: {
        type: Boolean,
        required: true
    },
    timestamp: { type: Date, 
        default: Date.now 
    }
});


const stepData = mongoose.model('steps',stepSchema);

module.exports = stepData;
