import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { logout } from '../services/authService';
import { FaHome, FaUserTie, FaBook, FaSignOutAlt } from 'react-icons/fa';

const Sidebar = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const activeLinkStyle = {
    backgroundColor: '#eef2ff',
    color: '#4f46e5',
    fontWeight: '600',
  };

  return (
    <div className="flex flex-col w-64 bg-white h-screen p-4 shadow-lg">
      <div className="text-2xl font-bold mb-10 text-gray-800">Byway</div>
      <nav> 
        <ul>
          <li className="mb-4">
            <NavLink 
              to="/dashboard" 
              className="flex items-center p-2 rounded-lg text-gray-600 hover:bg-gray-100"
              style={({ isActive }) => (isActive ? activeLinkStyle : undefined)}
            >
              <FaHome className="mr-3" />
              Dashboard
            </NavLink>
          </li>
          <li className="mb-4">
            <NavLink 
              to="/instructors" 
              className="flex items-center p-2 rounded-lg text-gray-600 hover:bg-gray-100"
              style={({ isActive }) => (isActive ? activeLinkStyle : undefined)}
            >
              <FaUserTie className="mr-3" />
              Instructors
            </NavLink>
          </li>
          <li className="mb-4">
            <NavLink 
              to="/courses" 
              className="flex items-center p-2 rounded-lg text-gray-600 hover:bg-gray-100"
              style={({ isActive }) => (isActive ? activeLinkStyle : undefined)}
            >
              <FaBook className="mr-3" />
              Courses
            </NavLink>
          </li>
          <li className="mt-8">
            <button onClick={handleLogout} className="w-full flex items-center p-2 text-gray-600 hover:bg-gray-100 rounded-lg">
              <FaSignOutAlt className="mr-3" />
              Logout
            </button>
          </li>
        </ul>
      </nav>
    </div>
  );
};

export default Sidebar;