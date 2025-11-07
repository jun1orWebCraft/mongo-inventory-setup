const express = require('express');
const { getDb } = require('../db');
const { ObjectId } = require('mongodb');


const router = express.Router();


// GET /api/products
router.get('/', async (req, res) => {
try {
const db = getDb();
const products = await db.collection('products').find().toArray();
res.json(products);
} catch (err) { res.status(500).json({ message: err.message }); }
});


// POST /api/products
router.post('/', async (req, res) => {
try {
const db = getDb();
const p = { ...req.body, createdAt: new Date(), updatedAt: new Date() };
const result = await db.collection('products').insertOne(p);
res.json({ id: result.insertedId });
} catch (err) { res.status(500).json({ message: err.message }); }
});


// PUT /api/products/:id
router.put('/:id', async (req, res) => {
try {
const db = getDb();
const id = new ObjectId(req.params.id);
await db.collection('products').updateOne({ _id: id }, { $set: { ...req.body, updatedAt: new Date() } });
res.json({ ok: true });
} catch (err) { res.status(500).json({ message: err.message }); }
});


// DELETE /api/products/:id
router.delete('/:id', async (req, res) => {
try {
const db = getDb();
const id = new ObjectId(req.params.id);
await db.collection('products').deleteOne({ _id: id });
res.json({ ok: true });
} catch (err) { res.status(500).json({ message: err.message }); }
});


module.exports = router;