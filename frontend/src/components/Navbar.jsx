import React from 'react';
import { Link } from 'react-router-dom';
import { Car } from 'lucide-react';

const Navbar = () => (
  <nav className="bg-slate-900 text-white p-4 shadow-xl">
    <div className="container mx-auto flex justify-between items-center">
      <Link to="/" className="flex items-center gap-2 text-2xl font-bold">
        <Car className="text-blue-500"/> CarValue AI
      </Link>
      <div className="space-x-8 font-medium">
        <Link to="/" className="hover:text-blue-400">Home</Link>
        <Link to="/predict" className="hover:text-blue-400">Predict</Link>
        <Link to="/about" className="hover:text-blue-400">About</Link>
      </div>
    </div>
  </nav>
);
export default Navbar;