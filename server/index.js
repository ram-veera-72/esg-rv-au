require('dotenv').config();

const express = require('express');
const app = express();
const port = process.env.PORT || 3000;

// Middleware
app.use(express.json());

app.get('/', (req, res) => {
  res.send('Hello from the server!');
});

// Routes
app.use('/api/emissions', require('./routes/emissions'));
app.use('/api/auth', require('./routes/auth'));

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
