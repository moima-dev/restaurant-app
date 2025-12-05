const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const connectDb = require('./src/config/db');

dotenv.config();
const app = express();

app.use(cors());
app.use(express.json());

connectDb();

app.get('/', (req, res) => {
  res.json({ message: 'Restaurant staff catering API' });
});

app.use('/api/meals', require('./src/routes/mealRoutes'));
app.use('/api/orders', require('./src/routes/orderRoutes'));
app.use('/api/topups', require('./src/routes/topupRoutes'));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port 5000`));
