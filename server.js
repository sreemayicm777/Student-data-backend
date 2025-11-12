const express = require('express');
const dotenv = require('dotenv');
const studentRoutes = require('./src/routes/studentRoutes');


// Load environment variables
dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json());

// Routes
app.use('/', studentRoutes);

// Start the server
app.listen(PORT, () => {
    console.log(` Server running on http://localhost:${PORT}`);
});
