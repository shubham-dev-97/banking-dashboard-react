import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import Navigation from './components/Layout/Navigation';
import LoanAnalysis from './components/LoanAnalysis';
import DepositAnalysis from './components/DepositAnalysis';
import Summary from './components/Summary';
import Home from './components/Home';

const theme = createTheme({
  palette: {
    primary: {
      main: '#1976d2',
    },
    secondary: {
      main: '#dc004e',
    },
  },
});

const App: React.FC = () => {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Router>
        <Navigation />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/loan-analysis" element={<LoanAnalysis />} />
          <Route path="/deposit-analysis" element={<DepositAnalysis />} />
          <Route path="/summary" element={<Summary />} />
        </Routes>
      </Router>
    </ThemeProvider>
  );
};

export default App;