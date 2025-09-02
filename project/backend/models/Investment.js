const mongoose = require("mongoose");

const investmentSchema = new mongoose.Schema({
    title: { type: String, required: true },
    amount: { type: Number, required: true, min: 0 },
    date: { type: Date, default: Date.now },
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true }
});

const Investment = mongoose.model("Investment", investmentSchema);

module.exports = Investment;