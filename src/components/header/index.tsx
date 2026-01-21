import { useState } from "react";
import { Link } from "react-router-dom";
import Links from "../links";
import { HiMenu, HiX } from "react-icons/hi";
import Login from "../../pages/login";
import Register from "../../pages/register";

const Header = () => {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 w-full bg-white shadow-md z-50">
      <div className="max-w-7xl mx-auto grid grid-cols-3 items-center px-6 py-4">
        
        {/* LOGO */}
        <Link to="/" className="flex items-center">
          <img src="/src/assets/Logo.png" alt="Logo" className="h-8 w-auto" />
        </Link>

        {/* DESKTOP NAV (CENTER) */}
        <nav className="hidden md:flex justify-center gap-8">
          <Link to="/" className="font-medium text-gray-700 hover:text-green-600">Home</Link>
          <Link to="/benefits" className="font-medium text-gray-700 hover:text-green-600">Benefits</Link>
          <Link to="/our" className="font-medium text-gray-700 hover:text-green-600">Our Classes</Link>
          <Link to="/contact" className="font-medium text-gray-700 hover:text-green-600">Contact Us</Link>
        </nav>

        {/* RIGHT SIDE */}
        <div className="flex justify-end items-center gap-4">
          
          {/* DESKTOP AUTH */}
          <div className="hidden md:flex gap-4">
            <Login />
            <Register />
          </div>

          {/* MOBILE MENU BUTTON */}
          <button
            className="md:hidden text-gray-700"
            onClick={() => setOpen(!open)}
          >
            {open ? <HiX size={28} /> : <HiMenu size={28} />}
          </button>
        </div>
      </div>

      {/* MOBILE MENU */}
      {open && (
        <button className="md:hidden border-t">
          <Links closeMenu={() => setOpen(false)} />
          <div className="flex flex-col gap-4 px-6 pb-6">
            <Login />
            <Register />
          </div>
        </button>
      )}
    </header>
  );
};

export default Header;
