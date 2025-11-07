require('dotenv').config();
const { MongoClient } = require('mongodb');


async function seed() {
const uri = process.env.MONGODB_URI;
if (!uri) throw new Error('MONGODB_URI missing');
const client = new MongoClient(uri);
try {
await client.connect();
const db = client.db();
await db.collection('products').insertMany([
{ name: 'Laptop Computer', description: '15-inch laptop with 16GB RAM', price: 999.99, quantity: 25, category: 'Electronics', sku: 'LAP-001', createdAt: new Date(), updatedAt: new Date() },
{ name: 'Wireless Mouse', description: 'Ergonomic mouse', price: 19.99, quantity: 150, category: 'Accessories', sku: 'MOU-001', createdAt: new Date(), updatedAt: new Date() }
]);
console.log('Seed completed');
} finally {
await client.close();
}
}


seed().catch(console.error);