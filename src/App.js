import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import RoomList from './components/RoomList';
import GuestList from './components/GuestList';
import './App.css';

function App() {
  return (
    <Router>
      <div className="App">
        <nav className="navbar">
          <h1>Hotel Management System</h1>
          <div className="nav-links">
            <Link to="/">Home</Link>
            <Link to="/rooms">Rooms</Link>
            <Link to="/guests">Guests</Link>
          </div>
        </nav>

        <div className="container">
          <Routes>
            <Route path="/" element={
              <div>
                <h2>Welcome to Hotel Management System</h2>
                <p>Manage your hotel efficiently with our system.</p>
              </div>
            } />
            <Route path="/rooms" element={<RoomList />} />
            <Route path="/guests" element={<GuestList />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;
