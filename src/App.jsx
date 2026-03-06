import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Home from './Pages/Home';
import Contact from './Pages/Contact';
import Services from './Pages/Services';
import Booking from './Pages/Booking';
import About from './Pages/About';
import Layout from './MainLayout/Layout'; // Your layout component with Navbar & Footer

const App = () => {
  return (
    <Routes>
     
      <Route path="/" element={<Layout />}>
        
        <Route index element={<Home />} />
        <Route path="Home" element={<Home />} />
        <Route path="Services" element={<Services />} />
        <Route path="Contact" element={<Contact />} />
        <Route path="Booking" element={<Booking />} />
        <Route path="About" element={<About />} />
      </Route>
    </Routes>
  );
};

export default App;