// server.js
const express = require('express');
const os = require('os');
const http = require('http');
const cors = require('cors');
const productsRouter = require('./routes/products');

const app = express();

// Middleware
app.use(cors()); // Enable CORS
app.use(express.json()); // Parse JSON request bodies

// Log all requests (method + URL)
app.use((req, res, next) => {
  console.log(`${req.method} ${req.url}`);
  next();
});

// Routes
app.use('/products', productsRouter);

// Start server
const PORT = 4000;
http.createServer(app).listen(PORT, () => {
  // Log system information
  console.log(`Server is running on port ${PORT}`);
  console.log(`Platform: ${os.platform()}`);
  console.log(`CPU Cores: ${os.cpus().length}`);
});
