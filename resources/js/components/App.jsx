import '../bootstrap'

import { Route, BrowserRouter as Router, Routes } from "react-router-dom";

import Aboutpages from './frontends/Aboutpages';
import Contactpages from './frontends/Contactpages';
import Homepage from './frontends/Homepages';
import Login from './backend/Login';
import React from 'react';
import Register from './backend/Register';
import Servicepages from './frontends/Servicepages';
import Navbar from './frontends/design/Navbar';

export default function App() {
    return (
        <Router>
            <Navbar/>
            <Routes>
                <Route path="/" element={<Homepage />} />
                <Route path="/about" element={<Aboutpages />} />
                <Route path="/service" element={<Servicepages />} />
                <Route path="/contact" element={<Contactpages />} />
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />
            </Routes>
        </Router>
    );
}

