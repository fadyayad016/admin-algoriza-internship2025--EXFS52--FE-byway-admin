import React from 'react';
import { LineChart, Line, XAxis, Tooltip, ResponsiveContainer, YAxis } from 'recharts';
import { BsArrowUpShort, BsCheckCircleFill, BsCalendar } from 'react-icons/bs';

const data = [
  { name: 'SEP', Deposits: 4000, Withdrawals: 2400 },
  { name: 'OCT', Deposits: 3000, Withdrawals: 1398 },
  { name: 'NOV', Deposits: 5500, Withdrawals: 4200 },
  { name: 'DEC', Deposits: 2780, Withdrawals: 3908 },
  { name: 'JAN', Deposits: 4890, Withdrawals: 3800 },
];

const CustomTooltip = ({ active, payload }) => {
  if (active && payload && payload.length) {
    const dataPoint = payload.find(p => p.dataKey === 'Deposits');
    return (
      <div className="relative">
        <div className="bg-indigo-600 text-white py-1 px-3 rounded-md shadow-lg">
          <p className="font-semibold">{`$${dataPoint.value.toFixed(2)}`}</p>
        </div>
        <div className="absolute left-1/2 -translate-x-1/2 w-0 h-0 border-l-4 border-l-transparent border-r-4 border-r-transparent border-t-4 border-t-indigo-600"></div>
      </div>
    );
  }
  return null;
};

const WalletChart = () => {
  return (
    <div className="bg-white p-6 rounded-xl shadow h-full flex flex-col sm:flex-row gap-6">
      
      <div className="flex-shrink-0"> 
          <h3 className="text-xl font-semibold text-gray-800">Wallet</h3>
          <p className="text-4xl font-bold text-gray-800 mt-4">$37.5K</p>
          <div className="text-sm text-gray-500 flex items-center mt-1">
            <span>Wallet Balance</span>
            <span className="flex items-center text-green-500 font-semibold ml-2">
              <BsArrowUpShort size={20} />
              +2.45%
            </span>
          </div>

          <div className="flex items-center text-green-700 bg-green-50 rounded-md p-2 mt-6">
            <BsCheckCircleFill className="mr-2" />
            <span className="font-semibold text-sm">On your account</span>
          </div>

          <div className="space-y-3 mt-6">
            <div className="flex items-center text-sm">
              <div className="w-2.5 h-2.5 rounded-full mr-2" style={{ backgroundColor: '#4338ca' }} />
              <span className="text-gray-600">Deposits</span>
            </div>
            <div className="flex items-center text-sm">
              <div className="w-2.5 h-2.5 rounded-full mr-2" style={{ backgroundColor: '#60a5fa' }} />
              <span className="text-gray-600">Withdrawals</span>
            </div>
          </div>
      </div>

      <div className="flex-grow flex flex-col">
        <div className="self-end">
            <button className="flex items-center text-sm text-gray-600 bg-gray-100 hover:bg-gray-200 px-3 py-2 rounded-lg">
                <BsCalendar className="mr-2" />
                This month
            </button>
        </div>
        
        <div className="flex-grow w-full h-48">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data} margin={{ top: 25, right: 10, left: 10, bottom: 5 }}>
              <Tooltip content={<CustomTooltip />} cursor={{ stroke: '#4338ca', strokeWidth: 1, strokeDasharray: '3 3' }} />
              <XAxis dataKey="name" axisLine={false} tickLine={false} dy={10} />
              <YAxis hide={true} domain={['dataMin - 1000', 'dataMax + 1000']} />
              <Line type="monotone" dataKey="Deposits" stroke="#4338ca" strokeWidth={3} dot={false} activeDot={{ r: 6, fill: '#4338ca', stroke: 'white', strokeWidth: 2 }} />
              <Line type="monotone" dataKey="Withdrawals" stroke="#60a5fa" strokeWidth={3} dot={false} activeDot={false} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default WalletChart;