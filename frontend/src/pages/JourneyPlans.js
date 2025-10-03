import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import axios from 'axios';
import {
  Container,
  Typography,
  Button,
  Grid,
  Card,
  CardContent,
  CardActions,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Box,
  IconButton,
  List,
  ListItem,
  ListItemText
} from '@mui/material';
import { Add as AddIcon, Edit as EditIcon, Delete as DeleteIcon } from '@mui/icons-material';

const JourneyPlans = () => {
  const [plans, setPlans] = useState([]);
  const [open, setOpen] = useState(false);
  const [editingPlan, setEditingPlan] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    locations: [],
    start_date: '',
    end_date: '',
    activities: [],
    description: ''
  });
  const { user } = useAuth();

  useEffect(() => {
    fetchPlans();
  }, []);

  const fetchPlans = async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/journey-plans');
      setPlans(response.data);
    } catch (error) {
      console.error('Error fetching plans:', error);
    }
  };

  const handleOpen = (plan = null) => {
    if (plan) {
      setEditingPlan(plan);
      setFormData({
        name: plan.name,
        locations: plan.locations || [],
        start_date: plan.start_date,
        end_date: plan.end_date,
        activities: plan.activities || [],
        description: plan.description
      });
    } else {
      setEditingPlan(null);
      setFormData({
        name: '',
        locations: [],
        start_date: '',
        end_date: '',
        activities: [],
        description: ''
      });
    }
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
    setEditingPlan(null);
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingPlan) {
        await axios.put(`http://localhost:5000/api/journey-plans/${editingPlan.id}`, formData);
      } else {
        await axios.post('http://localhost:5000/api/journey-plans', formData);
      }
      fetchPlans();
      handleClose();
    } catch (error) {
      console.error('Error saving plan:', error);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this plan?')) {
      try {
        await axios.delete(`http://localhost:5000/api/journey-plans/${id}`);
        fetchPlans();
      } catch (error) {
        console.error('Error deleting plan:', error);
      }
    }
  };

  return (
    <Container>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4 }}>
        <Typography variant="h4" component="h1">
          Journey Plans
        </Typography>
        <Button
          variant="contained"
          color="primary"
          startIcon={<AddIcon />}
          onClick={() => handleOpen()}
        >
          Add Plan
        </Button>
      </Box>

      <Grid container spacing={3}>
        {plans.map((plan) => (
          <Grid item xs={12} sm={6} md={4} key={plan.id}>
            <Card>
              <CardContent>
                <Typography variant="h6" component="h2">
                  {plan.name}
                </Typography>
                <Typography color="textSecondary" gutterBottom>
                  {new Date(plan.start_date).toLocaleDateString()} - {new Date(plan.end_date).toLocaleDateString()}
                </Typography>
                <Typography variant="body2" component="p" sx={{ mb: 2 }}>
                  {plan.description}
                </Typography>
                
                <Typography variant="subtitle2" gutterBottom>
                  Locations:
                </Typography>
                <List dense>
                  {plan.locations && plan.locations.map((location, index) => (
                    <ListItem key={index}>
                      <ListItemText primary={location} />
                    </ListItem>
                  ))}
                </List>

                <Typography variant="subtitle2" gutterBottom>
                  Activities:
                </Typography>
                <List dense>
                  {plan.activities && plan.activities.map((activity, index) => (
                    <ListItem key={index}>
                      <ListItemText primary={activity} />
                    </ListItem>
                  ))}
                </List>
              </CardContent>
              <CardActions>
                <IconButton onClick={() => handleOpen(plan)}>
                  <EditIcon />
                </IconButton>
                <IconButton onClick={() => handleDelete(plan.id)}>
                  <DeleteIcon />
                </IconButton>
              </CardActions>
            </Card>
          </Grid>
        ))}
      </Grid>

      <Dialog open={open} onClose={handleClose} maxWidth="sm" fullWidth>
        <DialogTitle>{editingPlan ? 'Edit Plan' : 'Add New Plan'}</DialogTitle>
        <form onSubmit={handleSubmit}>
          <DialogContent>
            <TextField
              fullWidth
              label="Plan Name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              margin="normal"
              required
            />
            <TextField
              fullWidth
              label="Description"
              name="description"
              value={formData.description}
              onChange={handleChange}
              margin="normal"
              multiline
              rows={4}
              required
            />
            <TextField
              fullWidth
              label="Start Date"
              name="start_date"
              type="date"
              value={formData.start_date}
              onChange={handleChange}
              margin="normal"
              InputLabelProps={{ shrink: true }}
              required
            />
            <TextField
              fullWidth
              label="End Date"
              name="end_date"
              type="date"
              value={formData.end_date}
              onChange={handleChange}
              margin="normal"
              InputLabelProps={{ shrink: true }}
              required
            />
            <TextField
              fullWidth
              label="Locations"
              name="locations"
              value={formData.locations.join('\n')}
              onChange={(e) => setFormData({ ...formData, locations: e.target.value.split('\n').filter(loc => loc.trim()) })}
              margin="normal"
              multiline
              rows={4}
            />
            <TextField
              fullWidth
              label="Activities"
              name="activities"
              value={formData.activities.join('\n')}
              onChange={(e) => setFormData({ ...formData, activities: e.target.value.split('\n').filter(act => act.trim()) })}
              margin="normal"
              multiline
              rows={4}
            />
          </DialogContent>
          <DialogActions>
            <Button onClick={handleClose}>Cancel</Button>
            <Button type="submit" variant="contained" color="primary">
              {editingPlan ? 'Update' : 'Add'}
            </Button>
          </DialogActions>
        </form>
      </Dialog>
    </Container>
  );
};

export default JourneyPlans; 