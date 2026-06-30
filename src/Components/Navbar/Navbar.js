import React, { useState } from 'react';
import './Navbar.css';
import { AnimatePresence } from 'framer-motion';
import Nav from './Nav';

export default function Navbar() {
    const [isActive, setIsActive] = useState(false);

    return (
        <div className="header">
            <div className="bar">
                <div className="el" onClick={() => setIsActive(!isActive)}>
                    <div className={`burger ${isActive ? 'burgerActive' : ''}`}></div>
                    <div className="label">
                        <p style={{ opacity: !isActive ? 1 : 0, transition: 'opacity 0.3s ease' }}></p>
                        <p style={{ opacity: isActive ? 1 : 0, transition: 'opacity 0.3s ease' }}></p>
                    </div>
                </div>
            </div>
            <AnimatePresence mode="wait">
                {isActive && <Nav />}
            </AnimatePresence>
        </div>
    );
}