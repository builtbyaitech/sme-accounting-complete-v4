
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import Dashboard from './pages/Dashboard';
import LoginPage from './pages/LoginPage';
import COAPage from './pages/COAPage';
import JournalPage from './pages/JournalPage';
import ReportPage from './pages/ReportPage';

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

function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Router>
        <Routes>
          <Route path="/login" element={<LoginPage />} />
          <Route path="/" element={<Dashboard />} />
          <Route path="/accounts" element={<COAPage />} />
          <Route path="/journals" element={<JournalPage />} />
          <Route path="/reports" element={<ReportPage />} />
        </Routes>
      </Router>
    </ThemeProvider>
  );
}

export default App;
