const db = require('../config/db');

const getJourneyPlans = (req, res) => {
  db.query(
    'SELECT * FROM journey_plans WHERE user_id = ?',
    [req.user.id],
    (error, plans) => {
      if (error) {
        console.error('Error fetching journey plans:', error);
        return res.status(500).json({ message: 'Error fetching journey plans' });
      }
      res.json(plans);
    }
  );
};

const createJourneyPlan = (req, res) => {
  const { name, locations, start_date, end_date, activities, description } = req.body;
  
  db.query(
    'INSERT INTO journey_plans (user_id, name, locations, start_date, end_date, activities, description, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, CURRENT_TIMESTAMP)',
    [
      req.user.id,
      name,
      JSON.stringify(locations),
      start_date,
      end_date,
      JSON.stringify(activities),
      description
    ],
    (error, result) => {
      if (error) {
        console.error('Error creating journey plan:', error);
        return res.status(500).json({ message: 'Error creating journey plan' });
      }
      res.status(201).json({ id: result.insertId, message: 'Journey plan created successfully' });
    }
  );
};

const updateJourneyPlan = (req, res) => {
  const { id } = req.params;
  const { name, locations, start_date, end_date, activities, description } = req.body;

  db.query(
    'UPDATE journey_plans SET name = ?, locations = ?, start_date = ?, end_date = ?, activities = ?, description = ? WHERE id = ? AND user_id = ?',
    [
      name,
      JSON.stringify(locations),
      start_date,
      end_date,
      JSON.stringify(activities),
      description,
      id,
      req.user.id
    ],
    (error, result) => {
      if (error) {
        console.error('Error updating journey plan:', error);
        return res.status(500).json({ message: 'Error updating journey plan' });
      }
      if (result.affectedRows === 0) {
        return res.status(404).json({ message: 'Journey plan not found' });
      }
      res.json({ message: 'Journey plan updated successfully' });
    }
  );
};

const deleteJourneyPlan = (req, res) => {
  const { id } = req.params;

  db.query(
    'DELETE FROM journey_plans WHERE id = ? AND user_id = ?',
    [id, req.user.id],
    (error, result) => {
      if (error) {
        console.error('Error deleting journey plan:', error);
        return res.status(500).json({ message: 'Error deleting journey plan' });
      }
      if (result.affectedRows === 0) {
        return res.status(404).json({ message: 'Journey plan not found' });
      }
      res.json({ message: 'Journey plan deleted successfully' });
    }
  );
};

module.exports = {
  getJourneyPlans,
  createJourneyPlan,
  updateJourneyPlan,
  deleteJourneyPlan
}; 