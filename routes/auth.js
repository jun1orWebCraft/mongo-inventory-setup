const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { getDb } = require('../db');


const router = express.Router();
const JWT_SECRET = process.env.JWT_SECRET || 'devsecret';


// Register
router.post('/register', async (req, res) => {
try {
const db = getDb();
const users = db.collection('users');
const { username, email, password, firstName, lastName } = req.body;


const existing = await users.findOne({ $or: [{ email }, { username }] });
if (existing) return res.status(400).json({ message: 'User exists' });


const hashed = await bcrypt.hash(password, 10);
const newUser = { username, email, password: hashed, firstName, lastName, role: 'user', isActive: true, createdAt: new Date() };


const result = await users.insertOne(newUser);
res.json({ id: result.insertedId });
} catch (err) {
res.status(500).json({ message: err.message });
}
});


// Login
router.post('/login', async (req, res) => {
try {
const db = getDb();
const users = db.collection('users');
const { email, password } = req.body;


const user = await users.findOne({ email });
if (!user) return res.status(400).json({ message: 'Invalid credentials' });


const ok = await bcrypt.compare(password, user.password);
if (!ok) return res.status(400).json({ message: 'Invalid credentials' });


await users.updateOne({ _id: user._id }, { $set: { lastLogin: new Date() } });


const token = jwt.sign({ userId: user._id, role: user.role }, JWT_SECRET, { expiresIn: '24h' });
const { password: _, ...userNoPass } = user;
res.json({ user: userNoPass, token });
} catch (err) {
res.status(500).json({ message: err.message });
}
});


module.exports = router;