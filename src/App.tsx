import React from 'react';
import { Routes, Route, Link } from 'react-router-dom';
import Home from './componants/Home';
import About from './componants/About';
import Contact from './componants/Contact';

function App() {
  return (
    <div>
      <nav style={{marginBottom: "20px", display: "flex", gap: "10px", backgroundColor: "#bb187aff", padding: "10px" }}>
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/contact">Contact</Link>
      </nav>

    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/about" element={<About />} />
      <Route path="/contact" element={<Contact />} />
    </Routes>
     </div>
  );
}

export default App;