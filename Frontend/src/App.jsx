import React from 'react';

import Contact from './Pages/Contact';
import { Routes, Route } from 'react-router-dom';
import Login from './Pages/Login';
import Register from './Pages/Register';
import Dashboard from './Pages/Dashboard';
import Opportunity from './Pages/Opportunity';

import Home from './Pages/Home';
import About from './Pages/About';
import AIAssistantPage from './Pages/AIAssistantPage';
import Navbar from './Components/Navbar';
import Footer from './Components/Footer';



const App = () => {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/about" element={<About />} />
        <Route path="/opportunity" element={<Opportunity />} />
        <Route path="/ai-assistant" element={<AIAssistantPage />} />
        <Route path="*" element={<Home />} />
      </Routes>
      <Footer />
    </>
  );
}

export default App