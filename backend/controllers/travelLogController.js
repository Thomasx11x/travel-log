const db = require('../config/db');

const getTravelLogs = (req, res) => {
  console.log('Getting travel logs for user:', req.user.id);
  db.query(
    'SELECT * FROM travel_logs WHERE userId = ?',
    [req.user.id],
    (error, logs) => {
      if (error) {
        console.error('Error fetching travel logs:', error);
        return res.status(500).json({ message: 'Error fetching travel logs' });
      }
      console.log('Found travel logs:', logs);
      res.json(logs);
    }
  );
};

const createTravelLog = (req, res) => {
  console.log('Creating travel log with data:', req.body);
  console.log('User ID:', req.user.id);
  
  const { title, description, location, start_date, end_date } = req.body;
  
  // Validate required fields
  if (!title || !location || !start_date || !end_date) {
    return res.status(400).json({ message: 'Missing required fields' });
  }
  
  const currentTime = new Date();
  
  const query = 'INSERT INTO travel_logs (title, description, location, start_date, end_date, userId, createdAt, updatedAt) VALUES (?, ?, ?, ?, ?, ?, ?, ?)';
  const values = [title, description || null, location, start_date, end_date, req.user.id, currentTime, currentTime];
  
  console.log('Executing query:', query);
  console.log('With values:', values);
  
  db.query(query, values, (error, result) => {
    if (error) {
      console.error('Error creating travel log:', error);
      return res.status(500).json({ 
        message: 'Error creating travel log',
        error: error.message,
        sql: error.sql,
        sqlMessage: error.sqlMessage
      });
    }
    console.log('Travel log created successfully:', result);
    res.status(201).json({ id: result.insertId, message: 'Travel log created successfully' });
  });
};

const updateTravelLog = (req, res) => {
  const { id } = req.params;
  const { title, description, location, start_date, end_date } = req.body;
  const currentTime = new Date();

  // Validate required fields
  if (!title || !location || !start_date || !end_date) {
    return res.status(400).json({ message: 'Missing required fields' });
  }

  console.log('Updating travel log:', { id, title, description, location, start_date, end_date });
  
  db.query(
    'UPDATE travel_logs SET title = ?, description = ?, location = ?, start_date = ?, end_date = ?, updatedAt = ? WHERE id = ? AND userId = ?',
    [title, description || null, location, start_date, end_date, currentTime, id, req.user.id],
    (error, result) => {
      if (error) {
        console.error('Error updating travel log:', error);
        return res.status(500).json({ message: 'Error updating travel log' });
      }
      if (result.affectedRows === 0) {
        return res.status(404).json({ message: 'Travel log not found' });
      }
      res.json({ message: 'Travel log updated successfully' });
    }
  );
};

const deleteTravelLog = (req, res) => {
  const { id } = req.params;
  console.log('Deleting travel log:', id);

  db.query(
    'DELETE FROM travel_logs WHERE id = ? AND userId = ?',
    [id, req.user.id],
    (error, result) => {
      if (error) {
        console.error('Error deleting travel log:', error);
        return res.status(500).json({ message: 'Error deleting travel log' });
      }
      if (result.affectedRows === 0) {
        return res.status(404).json({ message: 'Travel log not found' });
      }
      res.json({ message: 'Travel log deleted successfully' });
    }
  );
};

module.exports = {
  getTravelLogs,
  createTravelLog,
  updateTravelLog,
  deleteTravelLog
}; 