const { MongoClient } = require('mongodb');

   // Replace with your actual connection string
   const uri = "mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority";
   
   const client = new MongoClient(uri);

   async function testConnection() {
     try {
       await client.connect();
       console.log("✅ Connected to MongoDB Atlas!");
       
       const db = client.db("inventory_db");
       const collection = db.collection("products");
       
       const count = await collection.countDocuments();
       console.log(`📊 Products collection has ${count} documents`);
       
     } catch (error) {
       console.error("❌ Connection failed:", error);
     } finally {
       await client.close();
     }
   }

   testConnection();