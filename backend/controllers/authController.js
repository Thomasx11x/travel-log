const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const db = require('../config/db');

const register = (req, res) => {
  const { username, password, email, address } = req.body;

  console.log('Registration attempt:', { username, email }); 

 
  if (password.length < 8) {
    return res.status(400).json({ message: 'Password must be at least 8 characters long' });
  }

  
  bcrypt.hash(password, 10, (err, hashedPassword) => {
    if (err) {
      console.error('Password hashing error:', err);
      return res.status(500).json({ message: 'Error hashing password' });
    }

    const currentTime = new Date();

   
    db.query(
      'INSERT INTO users (username, password, email, address, createdAt, updatedAt) VALUES (?, ?, ?, ?, ?, ?)',
      [username, hashedPassword, email, address, currentTime, currentTime],
      (error, results) => {
        if (error) {
          console.error('Database error:', error); 
          if (error.code === 'ER_DUP_ENTRY') {
            return res.status(400).json({ message: 'Username or email already exists' });
          }
          return res.status(500).json({ 
            message: 'Error registering user',
            error: error.message 
          });
        }
        console.log('User registered successfully:', results); 
        res.status(201).json({ message: 'User registered successfully' });
      }
    );
  });
};

const login = (req, res) => {
  const { username, password } = req.body;

  
  db.query('SELECT * FROM users WHERE username = ?', [username], (error, users) => {
    if (error) {
      console.error('Database error:', error);
      return res.status(500).json({ message: 'Error logging in' });
    }
    
    if (users.length === 0) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    const user = users[0];

    
    bcrypt.compare(password, user.password, (err, isMatch) => {
      if (err) {
        console.error('Password comparison error:', err);
        return res.status(500).json({ message: 'Error comparing passwords' });
      }
      
      if (!isMatch) {
        return res.status(401).json({ message: 'Invalid credentials' });
      }

     
      const token = jwt.sign(
        { id: user.id, username: user.username },
        process.env.JWT_SECRET || 'your_jwt_secret_key',
        { expiresIn: '1h' }
      );

      res.json({
        token,
        user: {
          id: user.id,
          username: user.username,
          email: user.email
        }
      });
    });
  });
};

module.exports = {
  register,
  login
}; 