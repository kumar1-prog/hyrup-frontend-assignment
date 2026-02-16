import React, { useState } from "react";
import hyrup from "../assets/hyruplogo.png";
import pic from "../assets/features.jpeg";
import picture from "../assets/home.jpeg";
import pictur from "../assets/aboutUs.jpeg";

const NavgnBar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className='navbar'>
      
  <div className="logo">
  <img src={hyrup} alt="HYRUP Logo" className="logoImg" />
  <h3 className='span'>HYRUP </h3>
  <h3 className='t1'>    - Where talent Meets Oppurtunity</h3>
  
</div>
      <div className='topicons'>
        <nav className={'navlinks ${menuOpen ? "active": ""}'}>
        <a href="#"><img className='p1' src={picture}></img></a>
        <a href="#"><img className='p2' src={pictur}></img></a>
        <a href="#"><img className='p3' src = {pic}></img></a>
      </nav>
      </div>

      

      <div
        className='hamburger'
        onClick={() => setMenuOpen(!menuOpen)}
      >
        <span></span>
        <span></span>
        <span></span>
        
      </div>
    </header>
  );
};

export default NavgnBar;