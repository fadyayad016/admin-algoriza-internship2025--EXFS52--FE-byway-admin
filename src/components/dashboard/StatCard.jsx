import React from 'react';

const StatCard = ({ icon, title, value }) => {
  return (
    <div className="bg-white p-6 rounded-xl shadow flex items-center justify-between">
      <div>
        <p className="text-4xl font-bold text-gray-800">{value}</p>
        <p className="text-gray-500 mt-1">{title}</p>
      </div>
      {icon}
    </div>
  );
};

export default StatCard;