import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaStar, FaChevronLeft, FaChevronRight, FaSearch } from 'react-icons/fa';
import { HiOutlineAdjustmentsHorizontal } from "react-icons/hi2";
import { LuTrash } from "react-icons/lu";
import { CiEdit } from "react-icons/ci";
import { FiEye } from "react-icons/fi";

import { getCourses, deleteCourse } from "../services/courseService";
import { fetchCategories } from "../services/categoryService"; 

const API_BASE_URL = 'https://localhost:7104'; 

function CourseCard({ course,onView, onEdit, onDelete }) {
  const imageUrl = course.imagePath 
    ? `${API_BASE_URL}/${course.imagePath}` 
    : 'https://placehold.co/700x430?text=No+Image';
  const details = `${course.totalHours || 0} Hours. ${course.lecturesCount || 0} Lectures. ${course.level || 'N/A'}`;
  
  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden transition-transform transform hover:-translate-y-1">
      <div className="relative">
        <img className="w-full h-40 object-cover p-2 rounded-2xl" src={imageUrl} alt={course.name} />
        <span className="absolute top-3 left-3 bg-blue-100 text-blue-800 text-xs font-semibold px-3 py-1 rounded-full">{course.categoryName}</span>
      </div>
      <div className="p-4">
        <h3 className="text-lg font-bold text-gray-800">{course.name}</h3>
        <p className="text-sm text-gray-500 mt-1">By {course.instructorName}</p>
        <div className="flex items-center mt-2">
          {[...Array(5)].map((_, i) => (
            <FaStar key={i} className={i < course.rating ? 'text-yellow-400' : 'text-gray-300'} />
          ))}
        </div>
        <p className="text-xs text-gray-500 mt-2">{details}</p>
        <p className="text-xl font-bold text-gray-900 mt-2">${course.price ? course.price.toFixed(2) : '0.00'}</p>
        <hr className="my-3"/>
        <div className="flex items-center space-x-4">
            <button onClick={() => onView(course.id)} className="text-blue-500 hover:text-blue-700 text-xl"><FiEye /></button>
            <button onClick={() => onEdit(course.id)} className="text-blue-500 hover:text-blue-700 text-xl"><CiEdit /></button>
            <button onClick={() => onDelete(course)} className="text-red-500 hover:text-red-700 text-xl"><LuTrash /></button>
        </div>
      </div>
    </div>
  );
}

function CoursesPage() {
  const navigate = useNavigate();
  const [courses, setCourses] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [debouncedSearchTerm, setDebouncedSearchTerm] = useState('');

  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [courseToDelete, setCourseToDelete] = useState(null);

  const [currentPage, setCurrentPage] = useState(1);
  const [totalCourses, setTotalCourses] = useState(0);
  const PAGE_SIZE = 9; 
  const totalPages = Math.ceil(totalCourses / PAGE_SIZE);

  const loadCourses = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const params = {
        pageNumber: currentPage,
        pageSize: PAGE_SIZE,
      };
      if (selectedCategory) params.CategoryId = selectedCategory;
      if (debouncedSearchTerm) params.SearchTerm = debouncedSearchTerm;
      
      const response = await getCourses(params);
      setCourses(response.items || []);
      setTotalCourses(response.totalCount || 0);
    } catch (err) {
      console.error("Failed to fetch courses:", err);
      setError("Could not load courses. Please try again later.");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    const loadCategories = async () => {
        try {
            const response = await fetchCategories();
            setCategories(response || []);
        } catch (err) {
            console.error("Failed to fetch categories:", err);
        }
    };
    loadCategories();
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
        setDebouncedSearchTerm(searchTerm);
        setCurrentPage(1);
    }, 500);
    return () => clearTimeout(timer);
  }, [searchTerm]);

  useEffect(() => {
    loadCourses();
  }, [currentPage, selectedCategory, debouncedSearchTerm]);

  const handleCategoryChange = (e) => {
    setSelectedCategory(e.target.value);
    setCurrentPage(1);
  };


  const handleView = (courseId) => {
    navigate(`/courses/view/${courseId}`);
  };

  
  const handleEdit = (courseId) => {
    navigate(`/courses/edit/${courseId}`);
  };

  const handleDelete = (course) => {
    setCourseToDelete(course);
    setShowDeleteModal(true);
  };

  const confirmDelete = async () => {
    if (!courseToDelete) return;
    try {
      await deleteCourse(courseToDelete.id);
      if (courses.length === 1 && currentPage > 1) {
        setCurrentPage(currentPage - 1);
      } else {
        loadCourses(); 
      }
    } catch (err) {
      console.error("Failed to delete course:", err);
    } finally {
      setShowDeleteModal(false);
      setCourseToDelete(null);
    }
  };

  return (
    <div className="p-4 sm:p-6 lg:p-8 bg-gray-50 min-h-screen">
      <div className="flex flex-col sm:flex-row justify-between items-center mb-6 gap-4">
        <div className="flex items-center gap-3">
         <h1 className="text-2xl font-bold text-gray-800">Courses</h1>
         <span className="bg-gray-200 text-gray-700 text-sm font-semibold px-3 py-1 rounded-full">{totalCourses}</span>
        </div>
        <div className="flex flex-col sm:flex-row items-center gap-3 w-full sm:w-auto">
          <button onClick={() => navigate('/courses/add')} className="bg-gray-800 text-white font-semibold py-2 px-4 rounded-lg w-full sm:w-auto">Add Course</button>
          <select value={selectedCategory} onChange={handleCategoryChange} className="border border-gray-300 rounded-lg py-2 px-3 text-gray-700 w-full sm:w-auto">
            <option value="">All Categories</option>
            {categories.map((category) => (<option key={category.id} value={category.id}>{category.name}</option>))}
          </select>
          <div className="relative w-full sm:w-auto">
            <FaSearch className="absolute top-1/2 left-3 transform -translate-y-1/2 text-gray-400"/>
            <input type="text" placeholder="Search by name, price, rating..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className="border border-gray-300 rounded-lg py-2 pl-10 pr-3 w-full" />
          </div>
          <button className="p-2 border border-gray-300 rounded-lg text-gray-600"><HiOutlineAdjustmentsHorizontal size={20} /></button>
        </div>
      </div>
      
      {isLoading ? (
        <div className="text-center py-10 text-gray-500">Loading courses...</div>
      ) : error ? (
        <div className="text-center py-10 text-red-500">{error}</div>
      ) : courses.length === 0 ? (
        <div className="text-center py-10 text-gray-500">
          <h3 className="text-lg font-semibold">No Courses Found</h3>
          <p>Try adjusting your search or filter criteria.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {courses.map(course => (
            <CourseCard 
              key={course.id} 
              course={course}
              onView={handleView} 
              onEdit={handleEdit} 
              onDelete={handleDelete}
            />
          ))}
        </div>
      )}

      {!isLoading && totalPages > 1 && (
        <div className="flex justify-center mt-8">
          <nav className="inline-flex rounded-lg border border-gray-200 shadow-sm">
            <button
              onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
              disabled={currentPage === 1}
              className="inline-flex items-center justify-center px-4 py-2 text-gray-700 hover:bg-gray-50 focus:outline-none rounded-l-lg disabled:opacity-50"
            >
              <FaChevronLeft size={12} />
            </button>
            {[...Array(totalPages)].map((_, i) => {
              const page = i + 1;
              return (
                <button
                  key={page}
                  onClick={() => setCurrentPage(page)}
                  className={`inline-flex items-center justify-center px-4 py-2 border-t border-b border-l border-gray-200 ${
                    currentPage === page
                      ? 'font-bold text-gray-900 bg-gray-100'
                      : 'text-gray-700 hover:bg-gray-50'
                  } focus:outline-none`}
                >
                  {page}
                </button>
              );
            })}
            <button
              onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
              disabled={currentPage === totalPages}
              className="inline-flex items-center justify-center px-4 py-2 text-gray-700 hover:bg-gray-50 focus:outline-none rounded-r-lg border-l border-gray-200 disabled:opacity-50"
            >
              <FaChevronRight size={12} />
            </button>
          </nav>
        </div>
      )}
      
      {showDeleteModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-lg shadow-xl max-w-sm w-full">
            <h2 className="text-lg font-bold text-gray-800">Confirm Deletion</h2>
            <p className="text-gray-600 mt-2">Are you sure you want to delete the course "{courseToDelete?.name}"? This action cannot be undone.</p>
            <div className="flex justify-end space-x-4 mt-6">
              <button onClick={() => setShowDeleteModal(false)} className="bg-gray-200 text-gray-800 font-bold py-2 px-4 rounded-lg hover:bg-gray-300">
                Cancel
              </button>
              <button onClick={confirmDelete} className="bg-red-600 text-white font-bold py-2 px-4 rounded-lg hover:bg-red-700">
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default CoursesPage;

