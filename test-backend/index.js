const express = require('express');
const app = express();

const PORT = 3000;

// simple route
app.get('/', (req, res) => {
  res.send('Backend is running 🚀');
});

// test API route
app.get('/api', (req, res) => {
  res.json({
    message: "API working ✅",
    status: "success"
  });
});

// IMPORTANT: 0.0.0.0 for EC2
app.listen(PORT, '0.0.0.0', () => {
  console.log(`Server running on port ${PORT}`);
});