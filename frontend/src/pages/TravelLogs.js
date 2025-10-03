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
  IconButton
} from '@mui/material';
import { Add as AddIcon, Edit as EditIcon, Delete as DeleteIcon } from '@mui/icons-material';

const TravelLogs = () => {
  const [logs, setLogs] = useState([]);
  const [open, setOpen] = useState(false);
  const [editingLog, setEditingLog] = useState(null);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    start_date: '',
    end_date: '',
    location: ''
  });
  const { user } = useAuth();

  useEffect(() => {
    fetchLogs();
  }, []);

  const fetchLogs = async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/travel-logs');
      setLogs(response.data);
    } catch (error) {
      console.error('Error fetching logs:', error);
    }
  };

  const handleOpen = (log = null) => {
    if (log) {
      setEditingLog(log);
      setFormData({
        title: log.title,
        description: log.description,
        start_date: log.start_date,
        end_date: log.end_date,
        location: log.location || ''
      });
    } else {
      setEditingLog(null);
      setFormData({
        title: '',
        description: '',
        start_date: '',
        end_date: '',
        location: ''
      });
    }
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
    setEditingLog(null);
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
      if (editingLog) {
        await axios.put(`http://localhost:5000/api/travel-logs/${editingLog.id}`, formData);
      } else {
        await axios.post('http://localhost:5000/api/travel-logs', formData);
      }
      fetchLogs();
      handleClose();
    } catch (error) {
      console.error('Error saving log:', error);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this log?')) {
      try {
        await axios.delete(`http://localhost:5000/api/travel-logs/${id}`);
        fetchLogs();
      } catch (error) {
        console.error('Error deleting log:', error);
      }
    }
  };

  return (
    <Container>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4 }}>
        <Typography variant="h4" component="h1">
          Travel Logs
        </Typography>
        <Button
          variant="contained"
          color="primary"
          startIcon={<AddIcon />}
          onClick={() => handleOpen()}
        >
          Add Log
        </Button>
      </Box>

      <Grid container spacing={3}>
        {logs.map((log) => (
          <Grid item xs={12} sm={6} md={4} key={log.id}>
            <Card>
              <CardContent>
                <Typography variant="h6" component="h2">
                  {log.title}
                </Typography>
                <Typography color="textSecondary" gutterBottom>
                  {new Date(log.start_date).toLocaleDateString()} - {new Date(log.end_date).toLocaleDateString()}
                </Typography>
                <Typography variant="body2" component="p">
                  {log.description}
                </Typography>
                {log.location && (
                  <Box sx={{ mt: 1 }}>
                    <Typography
                      variant="caption"
                      sx={{
                        bgcolor: 'primary.light',
                        color: 'primary.contrastText',
                        px: 1,
                        py: 0.5,
                        borderRadius: 1,
                        mr: 1
                      }}
                    >
                      {log.location}
                    </Typography>
                  </Box>
                )}
              </CardContent>
              <CardActions>
                <IconButton onClick={() => handleOpen(log)}>
                  <EditIcon />
                </IconButton>
                <IconButton onClick={() => handleDelete(log.id)}>
                  <DeleteIcon />
                </IconButton>
              </CardActions>
            </Card>
          </Grid>
        ))}
      </Grid>

      <Dialog open={open} onClose={handleClose} maxWidth="sm" fullWidth>
        <DialogTitle>{editingLog ? 'Edit Log' : 'Add New Log'}</DialogTitle>
        <form onSubmit={handleSubmit}>
          <DialogContent>
            <TextField
              fullWidth
              label="Title"
              name="title"
              value={formData.title}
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
              label="Location"
              name="location"
              value={formData.location}
              onChange={handleChange}
              margin="normal"
              required
            />
          </DialogContent>
          <DialogActions>
            <Button onClick={handleClose}>Cancel</Button>
            <Button type="submit" variant="contained" color="primary">
              {editingLog ? 'Update' : 'Add'}
            </Button>
          </DialogActions>
        </form>
      </Dialog>
    </Container>
  );
};

export default TravelLogs; 