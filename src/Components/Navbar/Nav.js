import React, { useState } from 'react';
import { motion } from 'framer-motion';
import './Nav.css'; 
import { height } from './anim';
import Body from './Body';

const links = [
  { title: "Home", href: "/" },
  { title: "Residency", href: "/Residency" },
  { title: "Contact", href: "/Contact" },
];


export default function Nav() {
  const [selectedLink, setSelectedLink] = useState({ isActive: false, index: 0 });

  return (
    <motion.div variants={height} initial="initial" animate="enter" exit="exit" className="nav">
      <div className="wrapper">
        <div className="container">
          <Body links={links} selectedLink={selectedLink} setSelectedLink={setSelectedLink} />
        </div>
      
      </div>
    </motion.div>
  );
}