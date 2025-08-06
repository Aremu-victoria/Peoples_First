const mongoose = require('mongoose');

const memberSchema = new mongoose.Schema({
  name: { type: String, required: true },
  sector: { type: String, required: true },
  registrationNumber: { type: String, required: true },
  headOfMDA: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  phone: { type: String, required: true },
  address: { type: String, required: true },
  password: { type: String, required: true },
  joinedAt: { type: Date, default: Date.now }
});

module.exports = memberSchema;