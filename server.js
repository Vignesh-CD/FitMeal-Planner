const express = require('express');
const cors = require('cors');
const { Pool } = require('pg');
const bodyParser = require('body-parser');

const app = express();

app.use(cors());
app.use(bodyParser.json());

const pool = new Pool({
  user: 'postgres',
  host: 'localhost',
  database: 'fitmeal',
  password: 'Vicky@2701', 
  port: 5432,
});

app.get('/', (req, res) => {
  res.send('Server is working!');
});


app.post('/register', async (req, res) => {
  const { username, email, password } = req.body;

  if (!username || !email || !password) {
    return res.status(400).json({ error: 'All fields are required.' });
  }

  try {
    const result = await pool.query(
      'INSERT INTO users (username, email, password) VALUES ($1, $2, $3) RETURNING *',
      [username, email, password]
    );
    res.status(201).json(result.rows[0]);
  } catch (err) {
    console.error('Error inserting user:', err.message);
    res.status(500).json({ error: 'Registration failed.' });
  }
});


app.post('/login', async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ error: 'Email and password are required.' });
  }

  try {
    const result = await pool.query(
      'SELECT * FROM users WHERE email = $1 AND password = $2',
      [email, password]
    );

    if (result.rows.length > 0) {
      res.status(200).json({ message: 'Login successful', user: result.rows[0] });
    } else {
      res.status(401).json({ error: 'Invalid email or password' });
    }
  } catch (err) {
    console.error('Login error:', err.message);
    res.status(500).json({ error: 'Server error' });
  }
});


app.post('/add-meal', async (req, res) => {
  const { date, mealName, quantity, mealType } = req.body;

  console.log('Received meal data:', req.body);

  if (!date || !mealName || !quantity || !mealType) {
    return res.status(400).json({ error: 'All fields are required.' });
  }

  try {
    const result = await pool.query(
      'INSERT INTO extrameals (date, meal_name, quantity, meal_type) VALUES ($1, $2, $3, $4) RETURNING *',
      [date, mealName, quantity, mealType]
    );

    console.log('Meal inserted:', result.rows[0]); 

    res.status(201).json({ message: 'Meal added successfully', data: result.rows[0] });
  } catch (err) {
    console.error('Error inserting meal:', err.message);
    res.status(500).json({ error: 'Database insert failed' });
  }
});


const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
