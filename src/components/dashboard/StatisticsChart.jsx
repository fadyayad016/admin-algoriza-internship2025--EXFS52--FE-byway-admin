import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';

const data = [
    { name: 'Categories', value: 20 },
    { name: 'Courses', value: 20 },
    { name: 'Instructors', value: 60 },
];

const COLORS = ['#4338ca', '#60a5fa', '#a5b4fc'];

const StatisticsChart = () => {
  return (
    <div className="bg-white p-6 rounded-xl shadow h-full flex flex-col justify-between">
      <h3 className="text-xl font-semibold text-gray-800">Statistics</h3>
      
      <div className="w-full h-40 my-4">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
             
             
              dataKey="value"
              stroke="none"
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
          </PieChart>
        </ResponsiveContainer>
      </div>

      <div className="grid grid-cols-3 gap-4 mt-6 text-center">
        {data.map((entry, index) => (
          <div key={`legend-${index}`} className="flex flex-col items-center text-sm">
            <div className="flex items-center mb-1">
              <div className="w-2.5 h-2.5 rounded-full mr-1.5" style={{ backgroundColor: COLORS[index] }} />
              <span className="text-gray-600">{entry.name}</span>
            </div>
            <span className="font-bold text-gray-800 text-lg">{entry.value}%</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default StatisticsChart;