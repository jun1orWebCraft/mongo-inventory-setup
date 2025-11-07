require('dotenv').config();
const express = require('express');
const { connect } = require('./db');


const app = express();
app.use(express.json());


// Connect to DB then start server
connect()
.then(() => {
// mount routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/products', require('./routes/products'));


const port = process.env.PORT || 3000;
app.listen(port, () => console.log(`Server running on port ${port}`));
})
.catch(err => {
console.error('Failed to start app', err);
process.exit(1);
});