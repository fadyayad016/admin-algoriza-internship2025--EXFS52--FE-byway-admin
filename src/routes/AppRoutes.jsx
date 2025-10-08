import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';

import LoginPage from '../pages/LoginPage';
import DashboardPage from '../pages/DashboardPage';
import ProtectedRoute from './ProtectedRoute';
import MainLayout from '../components/MainLayout'; 

import InstructorsPage from '../pages/InstructorsPage';
 import CoursesPage from '../pages/CoursesPage';
import AddCoursePage from '../pages/AddCoursePage'; 
import UpdateCoursePage  from '../pages/UpdateCoursePage';    
import ReadCoursePage from '../pages/ReadCoursePage';


const AppRouter = () => {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />

     
      <Route element={<ProtectedRoute />}>
        <Route element={<MainLayout />}>
          <Route path="/dashboard" element={<DashboardPage />} />
           <Route path="/instructors" element={<InstructorsPage />} />
          <Route path="/courses" element={<CoursesPage />} /> 
          <Route path="/courses/add" element={<AddCoursePage />} /> 
          <Route path="/courses/edit/:id" element={<UpdateCoursePage />} />
                    <Route path="/courses/view/:id" element={<ReadCoursePage />} />

        </Route>
      </Route>
      
     
      <Route path="*" element={<Navigate to="/dashboard" replace />} />
    </Routes>
  );
};

export default AppRouter;