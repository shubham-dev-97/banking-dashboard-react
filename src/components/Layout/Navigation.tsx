import React from 'react';
import { AppBar, Toolbar, Button, Box } from '@mui/material';
import { Home, AccountBalance, Savings, Summarize } from '@mui/icons-material';
import { useNavigate, useLocation } from 'react-router-dom';
// import Test from '../Dashboard/Test';


const Navigation: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const navItems = [
    // { label: 'Test', path: '/', icon: <Test /> },
    { label: 'Home', path: '/', icon: <Home /> },
    { label: 'Loan Analysis', path: '/loan-analysis', icon: <AccountBalance /> },
    { label: 'Deposit Analysis', path: '/deposit-analysis', icon: <Savings /> },
    { label: 'Summary', path: '/summary', icon: <Summarize /> },
  ];

  return (
    <AppBar position="static">
      <Toolbar>
        <Box sx={{ display: 'flex', flexGrow: 1 }}>
          {navItems.map((item) => (
            <Button
              key={item.label}
              color="inherit"
              startIcon={item.icon}
              onClick={() => navigate(item.path)}
              sx={{
                mx: 1,
                backgroundColor: location.pathname === item.path ? 'rgba(255, 255, 255, 0.2)' : 'transparent',
                '&:hover': {
                  backgroundColor: 'rgba(255, 255, 255, 0.1)',
                },
              }}
            >
              {item.label}
            </Button>
          ))}
        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default Navigation;