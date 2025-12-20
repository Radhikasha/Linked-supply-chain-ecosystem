import React from 'react';
import LandingPage from './components/LandingPage';
import IndustriesPage from './components/IndustriesPage';
import ResourcesPage from './components/ResourcesPage';
import AboutPage from './components/AboutPage';
import Dashboard from './components/Dashboard';
import './App.css';
import { Routes, Route } from 'react-router-dom';

function App() {
  return (
    <div className="App">
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/industries" element={<IndustriesPage />} />
        <Route path="/resources" element={<ResourcesPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/dashboard" element={<Dashboard />} />
      </Routes>
    </div>
  );
}

export default App;
