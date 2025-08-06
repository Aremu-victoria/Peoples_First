
const express = require('express');
const cors = require('cors');
const app = express();
require('dotenv').config();
const mongoose = require('mongoose');
const port = process.env.PORT || 4500;
const URI = process.env.MONGO_URL;
const memberSchema = require('./models/UsersModel');

app.use(cors());
app.use(express.json());


// Database Connection
mongoose
  .connect(URI)
  .then(() => console.log("Database connected successfully"))
  .catch((err) => console.log("Database connection error:", err));



// Simple test route
app.get('/', (req, res) => {
  res.send('Hello World!');
});


// Register route
app.post('/register', async (req, res) => {
  const {
    mdaName,
    sector,
    registrationNumber,
    headOfMDA,
    email,
    phone,
    address,
    password,
    confirmPassword
  } = req.body;

  if (!mdaName || !sector || !registrationNumber || !headOfMDA || !email || !phone || !address || !password || !confirmPassword) {
    return res.status(400).json({ message: 'All fields are required' });
  }
  if (password !== confirmPassword) {
    return res.status(400).json({ message: 'Passwords do not match' });
  }
  try {
    const existingUser = await memberSchema.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: 'Email already registered' });
    }
    const newUser = new memberSchema({
      name: mdaName,
      sector,
      registrationNumber,
      headOfMDA,
      email,
      phone,
      address,
      password
    });
    await newUser.save();
    res.status(201).json({ message: 'User registered successfully' });
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Login route
app.post('/login', async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) {
    return res.status(400).json({ message: 'All fields are required' });
  }
  try {
    const user = await memberSchema.findOne({ email, password });
    if (!user) {
      return res.status(400).json({ message: 'Invalid email or password' });
    }
    res.json({ message: 'Login successful' });
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});