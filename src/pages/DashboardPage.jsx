import React, { useState, useEffect } from 'react'; // Import hooks
import StatCard from '../components/dashboard/StatCard';
import WalletChart from '../components/dashboard/WalletChart';
import StatisticsChart from '../components/dashboard/StatisticsChart';
import { getInstructorsCount } from '../services/dashboardService'; 


import { FaUser, FaFolder } from 'react-icons/fa';
import { BiDetail } from "react-icons/bi";

const DashboardPage = () => {
  const [stats, setStats] = useState({ instructors: 0, categories: 10, courses: 36 });

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const instructorCount = await getInstructorsCount(); 
        setStats(prevStats => ({
          ...prevStats, 
          instructors: instructorCount, 
        }));
      } catch (error) {
        console.error("Failed to fetch instructor count", error);
      }
    };

    fetchStats();
  }, []); 

  return (
    <div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
        <StatCard
          title="Instructors"
          value={stats.instructors} 
          icon={<FaUser className="mb-5" size={24}/>}
        />
        <StatCard
          title="Categories"
          value={stats.categories}
          icon={<BiDetail className="mb-5" size={24}/>}
        />
        <StatCard
          title="Courses"
          value={stats.courses}
          icon={<FaFolder className="mb-5" size={24}/>}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <WalletChart />
        </div>
        <div>
          <StatisticsChart />
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;