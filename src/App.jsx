import { useEffect, useState } from 'react';
import { supabase } from './lib/supabaseClient';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import { useTheme } from './lib/theme';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Dashboard from './components/Dashboard';
import Login from './components/Login';
import ResetPassword from "./pages/ResetPassword"; // <-- Ensure this file exists!

// Only the date/time pickers use MUI; everything else is themed in index.css
const muiThemes = {
  light: createTheme(),
  dark: createTheme({
    palette: {
      mode: 'dark',
      background: { default: '#1c1f24', paper: '#23272d' },
    },
  }),
};

function App() {
  const theme = useTheme();
  const [session, setSession] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // 1. Check active session on load
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      setLoading(false);
    });

    // 2. Listen for changes (login/logout)
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
    });

    return () => subscription.unsubscribe();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-sm font-bold text-gray-400 animate-pulse">LOADING SYSTEM...</div>
      </div>
    );
  }

  return (
    <ThemeProvider theme={muiThemes[theme]}>
    <BrowserRouter>
      <Routes>
        {/* Public Routes */}
        <Route 
          path="/login" 
          element={!session ? <Login onLogin={setSession} /> : <Navigate to="/dashboard" />} 
        />
        <Route 
          path="/reset-password" 
          element={<ResetPassword />} 
        />

        {/* Protected Route */}
        <Route 
          path="/dashboard" 
          element={session ? <Dashboard key={session.user.id} session={session} /> : <Navigate to="/login" />} 
        />

        {/* Fallback Route (Catches anything else) */}
        <Route 
          path="*" 
          element={<Navigate to={session ? "/dashboard" : "/login"} />} 
        />
      </Routes>
    </BrowserRouter>
    </ThemeProvider>
  );
}

export default App;