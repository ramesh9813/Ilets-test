import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Landing from './pages/Landing';
import Login from './pages/Login';
import Register from './pages/Register';
import ProtectedRoute from './components/ProtectedRoute';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import WritingTest from './pages/WritingTest';
import ReadingTest from './pages/ReadingTest';
import SpeakingTest from './pages/SpeakingTest';
import ListeningTest from './pages/ListeningTest';

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          <Route element={<ProtectedRoute />}>
             <Route element={<Layout />}>
               <Route path="/dashboard" element={<Dashboard />} />
               <Route path="/test/writing" element={<WritingTest />} />
               <Route path="/test/reading" element={<ReadingTest />} />
               <Route path="/test/listening" element={<ListeningTest />} />
               <Route path="/test/speaking" element={<SpeakingTest />} />
               <Route path="/profile" element={<h1>Profile Coming Soon</h1>} />
               <Route path="/settings" element={<h1>Settings Coming Soon</h1>} />
             </Route>
          </Route>
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;
