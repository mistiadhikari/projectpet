import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import Logo from '../assets/logo.png';

const Navbar = () => {

  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="bg-orange-600 text-white shadow-md">

      <div className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">

        {/* Logo */}
        <div className="flex items-center space-x-2">
          <img src={Logo} alt="Dog Logo" className="w-12 h-12 object-cover" />
          <span className="text-2xl font-bold">PawJimmy</span>
        </div>

        {/* Desktop Links */}
        <div className="hidden md:flex space-x-6">
          <NavLink to="/" className={({isActive}) => isActive ? "underline font-semibold" : "hover:underline"}>
            Home
          </NavLink>

          <NavLink to="/Services" className={({isActive}) => isActive ? "underline font-semibold" : "hover:underline"}>
            Services
          </NavLink>

          <NavLink to="/Booking" className={({isActive}) => isActive ? "underline font-semibold" : "hover:underline"}>
            Booking
          </NavLink>

          <NavLink to="/Contact" className={({isActive}) => isActive ? "underline font-semibold" : "hover:underline"}>
            Contact
          </NavLink>

          <NavLink to="/About" className={({isActive}) => isActive ? "underline font-semibold" : "hover:underline"}>
            About
          </NavLink>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-3xl"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          ☰
        </button>

      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden flex flex-col items-center bg-orange-500 py-4 space-y-4">
          <NavLink to="/" onClick={() => setMenuOpen(false)}>Home</NavLink>
          <NavLink to="/Services" onClick={() => setMenuOpen(false)}>Services</NavLink>
          <NavLink to="/Booking" onClick={() => setMenuOpen(false)}>Booking</NavLink>
          <NavLink to="/Contact" onClick={() => setMenuOpen(false)}>Contact</NavLink>
          <NavLink to="/About" onClick={() => setMenuOpen(false)}>About</NavLink>
        </div>
      )}

    </nav>
  )
}

export default Navbar;