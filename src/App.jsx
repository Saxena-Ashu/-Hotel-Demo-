import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Header from './components/common/Header';
import Footer from './components/common/Footer';
import Hero from './components/sections/Hero';
import Accommodations from './pages/Accommodations';
import Dining from './pages/Dining';
import Experiences from './pages/Experiences';
import Gallery from './pages/Gallery';
import Location from './pages/Location';
import RoomDetails from './pages/RoomDetails';
import './index.css';

function App() {
  return (
    <BrowserRouter>
      <Header />
      <Routes>
        <Route path="/" element={<Hero />} />
        <Route path="/accommodations" element={<Accommodations />} />
        <Route path="/dining" element={<Dining />} />
        <Route path="/experiences" element={<Experiences />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/location" element={<Location />} />
        <Route path="/room/:roomId" element={<RoomDetails />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  );
}

export default App;