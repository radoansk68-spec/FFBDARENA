const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(express.static('public'));

if (process.env.MONGO_URI) {
  mongoose
    .connect(process.env.MONGO_URI)
    .then(() => console.log('MongoDB Connected'))
    .catch((error) => console.error('Mongo connection failed:', error.message));
} else {
  console.log('MONGO_URI not set, running without database connection');
}

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', app: 'FF BD ARENA' });
});

app.listen(PORT, () => {
  console.log(`FF BD ARENA Running on http://localhost:${PORT}`);
});
