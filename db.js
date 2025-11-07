const { MongoClient } = require('mongodb');
const uri = process.env.MONGODB_URI;
if (!uri) throw new Error('MONGODB_URI not set in .env');


const client = new MongoClient(uri);
let db = null;


async function connect() {
if (db) return db;
await client.connect();
db = client.db(); // uses database from URI or default
console.log('Connected to MongoDB');
return db;
}


function getDb() {
if (!db) throw new Error('Must call connect first');
return db;
}


module.exports = { connect, getDb, client };