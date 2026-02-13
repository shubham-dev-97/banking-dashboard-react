import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import Navigation from './components/Layout/Navigation';
import LoanAnalysis from './components/LoanAnalysis';
import DepositAnalysis from './components/DepositAnalysis';
import Summary from './components/Summary';
import Home from './components/Home';
import Login from "./Pages/Login";
import ProtectedRoute from "./components/ProtectedRoute";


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

// const App: React.FC = () => {
//   return (
//     <ThemeProvider theme={theme}>
//       <CssBaseline />
//       <Router>
//         <Navigation />
//         <Routes>
//           { <Route path="/" element={<Home />} />
//           <Route path="/loan-analysis" element={<LoanAnalysis />} />
//           <Route path="/deposit-analysis" element={<DepositAnalysis />} />
//           <Route path="/summary" element={<Summary />} /> */
          
//           // New Routing model
//            }
//         </Routes>
//       </Router>
//     </ThemeProvider>
//   );
// };


const App: React.FC = () => {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />

      <Router>
        <Navigation />
          
          <Routes>
  {/* Login first (root) */}
  <Route path="/" element={<Login />} />
  <Route path="/login" element={<Login />} />

  {/* Protected pages */}
  <Route path="/home" element={<ProtectedRoute><Home /></ProtectedRoute>} />
  <Route path="/loan-analysis" element={<ProtectedRoute><LoanAnalysis /></ProtectedRoute>} />
  <Route path="/deposit-analysis" element={<ProtectedRoute><DepositAnalysis /></ProtectedRoute>} />
  <Route path="/summary" element={<ProtectedRoute><Summary /></ProtectedRoute>} />
</Routes>
        
      </Router>
    </ThemeProvider>
  );
};

export default App;