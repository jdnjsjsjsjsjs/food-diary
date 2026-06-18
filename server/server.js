const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');

dotenv.config();

require('./database/initDb');

const app = express();

app.use(cors());
app.use(express.json());

const authRoutes = require('./routes/authRoutes');
app.use('/api/auth', authRoutes);

const authMiddleware = require('./middleware/authMiddleware');

const userRoutes = require('./routes/userRoutes');
app.use('/api/user', userRoutes);

const foodRoutes = require('./routes/foodRoutes');
app.use('/api/food', foodRoutes);

app.get('/', (req, res) => {
  res.json({
    message: 'Server works!'
  });
});

app.get('/api/test', authMiddleware, (req, res) => {
  res.json({
    message: 'Ты авторизован',
    user: req.user
  });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server started on port ${PORT}`);
});