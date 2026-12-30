import React from 'react';
import { Routes, Route, Link } from 'react-router';

import Home from './pages/Home';
import About from './pages/About';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Preferences from './pages/Preference';
import AllDestinations from './pages/AllDestination';

import Summer from './pages/Summer';
import Winter from './pages/Winter';
import Monsoon from './pages/Monsoon';
import Spring from './pages/Spring';

import './App.css';

function App() {
  return (
    <div>

      <nav className="navbar">
        <h2>SeasonScape</h2>

        <div>
          <Link to="/">Home</Link>
          <Link to="/about">About</Link>
          <Link to="/login">Login</Link>
          <Link to="/signup">Sign Up</Link>
        </div>
      </nav>

      <Routes>

        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />

        <Route path="/preferences" element={<Preferences />} />

        <Route path="/summer" element={<Summer />} />
        <Route path="/winter" element={<Winter />} />
        <Route path="/monsoon" element={<Monsoon />} />
        <Route path="/spring" element={<Spring />} />
        <Route
           path="/all-destinations"
           element={<AllDestinations />}
        />

      </Routes>

      <footer>
        © 2026 SeasonScape | Explore India Your Way
      </footer>

    </div>
  );
}

export default App;