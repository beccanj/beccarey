import { useState } from 'react'

import './App.css'
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Header from './components/Header';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Checkout from './pages/Checkout';

function App() {


  return (
    <>
   
      <Router>
      <Routes>
       
        <Route path="/head" element={<Header />} />
        <Route path="/nav" element={<Navbar />} />
        <Route path="/" element={<Home />} />
        <Route path="/checkout" element={<Checkout />} />
        


      </Routes>
    </Router>
    </>
  )
}

export default App
