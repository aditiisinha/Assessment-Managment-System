import React from 'react';
import Login from './pages/Login';
import Signup from './pages/Signup';
import GenerateReportForm from './components/GenerateReportForm';

export default function App() {
  return (
    <div style={{ padding: 16 }}>
      <h1>Assessment Management System</h1>
      <Signup />
      <Login />
      <GenerateReportForm />
    </div>
  );
}
