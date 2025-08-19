const express = require('express');
const app = express();
const cors = require('cors');
const path = require('path');
require('dotenv').config();
require('./db'); // MongoDB connect karega

const authRoutes = require('./routes/authRoute'); // 🔁 Corrected case
const uploadRoutes = require('./routes/uploadRoute');

app.use(cors());
app.use(express.json());
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

app.use('/api/auth', authRoutes);
app.use('/api', uploadRoutes);

const PORT = 5000;
app.listen(PORT, () => {
  console.log(`✅ Server running on port ${PORT}`);
});
