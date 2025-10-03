import React from 'react';
import { Link as RouterLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  Box,
  IconButton
} from '@mui/material';
import { TravelExplore as TravelIcon, FlightTakeoff as JourneyIcon } from '@mui/icons-material';

const Navigation = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <AppBar position="static">
      <Toolbar>
        <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
          Travel Log
        </Typography>
        
        {user ? (
          <Box>
            <Button
              color="inherit"
              component={RouterLink}
              to="/travel-logs"
              startIcon={<TravelIcon />}
            >
              Travel Logs
            </Button>
            <Button
              color="inherit"
              component={RouterLink}
              to="/journey-plans"
              startIcon={<JourneyIcon />}
            >
              Journey Plans
            </Button>
            <Button color="inherit" onClick={handleLogout}>
              Logout
            </Button>
          </Box>
        ) : (
          <Box>
            <Button color="inherit" component={RouterLink} to="/login">
              Login
            </Button>
            <Button color="inherit" component={RouterLink} to="/register">
              Register
            </Button>
          </Box>
        )}
      </Toolbar>
    </AppBar>
  );
};

export default Navigation; 