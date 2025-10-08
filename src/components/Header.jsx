import React from 'react';
import { useLocation } from 'react-router-dom';
import { FaBell, FaUserCircle } from 'react-icons/fa';

const Header = () => {
  const location = useLocation();

  const generateTitle = () => {
    const pathSegments = location.pathname.slice(1).split('/').filter(Boolean);
    
    if (pathSegments.length === 0) {
      return 'Dashboard';
    }

    const capitalizedSegments = pathSegments.map(segment => 
      segment.charAt(0).toUpperCase() + segment.slice(1)
    );

    return `Dashboard / ${capitalizedSegments.join(' / ')}`;
  };

  return (
    <header className="bg-white shadow-sm p-4 flex justify-between items-center">
      <div>
        <h1 className="text-xl font-semibold text-gray-700">{generateTitle()}</h1>
      </div>
      <div className="flex items-center space-x-6">
        <button className="relative text-gray-600 hover:text-gray-800 focus:outline-none">
          <FaBell size={24} />
          <span className="absolute top-0 right-0 block h-2 w-2 rounded-full bg-red-500 ring-2 ring-white"></span>
        </button>
        <button className="text-gray-600 hover:text-gray-800 focus:outline-none">
          <FaUserCircle size={24} />
        </button>
      </div>
    </header>
  );
};

export default Header;