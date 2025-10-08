import React, { useState, useEffect, useCallback } from "react";
import { FaSearch, FaChevronLeft, FaChevronRight } from "react-icons/fa";
import { LuTrash } from "react-icons/lu";
import { CiEdit } from "react-icons/ci";
import { FiEye } from "react-icons/fi";
import { IoStarSharp } from "react-icons/io5";

import {
  fetchInstructors,
  deleteInstructor,
} from "../services/instructorService";
import AddInstructorModal from "../components/Instructors/AddInstructorModal";
import UpdateInstructorModal from "../components/Instructors/UpdateInstructorModal";
import ReadInstructorModal from "../components/Instructors/ReadInstructorModal";
import DeleteInstructorModal from "../components/Instructors/DeleteInstructorModal";

const StarRating = ({ rating }) => {
  const totalStars = 5;
  return (
    <div className="flex items-center">
      {[...Array(totalStars)].map((_, index) => (
        <IoStarSharp
          key={index}
          className={index < rating ? "text-yellow-400" : "text-gray-300"}
        />
      ))}
    </div>
  );
};

function InstructorsPage() {
  const [instructors, setInstructors] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  const [currentPage, setCurrentPage] = useState(1);
  const [totalInstructors, setTotalInstructors] = useState(0);

  const [globalSearchTerm, setGlobalSearchTerm] = useState("");

  const PAGE_SIZE = 10;

  const [isAddModalOpen, setAddModalOpen] = useState(false);
  const [isUpdateModalOpen, setUpdateModalOpen] = useState(false);
  const [isReadModalOpen, setReadModalOpen] = useState(false);
  const [isDeleteModalOpen, setDeleteModalOpen] = useState(false);
  const [selectedInstructor, setSelectedInstructor] = useState(null);

  const jobTitleMap = {
    0: "FullstackDeveloper",
    1: "FrontendDeveloper",
    2: "BackendDeveloper",
    3: "UXXIDesigner",
  };

  const loadInstructors = useCallback(async () => {
    setIsLoading(true);
    try {
      const data = await fetchInstructors({
        page: currentPage,
        pageSize: PAGE_SIZE,
        searchTerm: globalSearchTerm,
      });
      setInstructors(data.items || []);
      setTotalInstructors(data.totalCount || 0);
    } catch (error) {
      console.error("Failed to fetch instructors:", error);
      setInstructors([]);
      setTotalInstructors(0);
    } finally {
      setIsLoading(false);
    }
  }, [currentPage, globalSearchTerm]);

  useEffect(() => {
    loadInstructors();
  }, [loadInstructors]);
  const handleOpenDeleteModal = (instructor) => {
    setSelectedInstructor(instructor);
    setDeleteModalOpen(true);
  };

  const handleCloseDeleteModal = () => {
    setDeleteModalOpen(false);
    setSelectedInstructor(null);
  };

  const handleConfirmDelete = async () => {
    if (!selectedInstructor) return;

    try {
      await deleteInstructor(selectedInstructor.id);
      handleCloseDeleteModal();
      loadInstructors();
    } catch (error) {
      console.error("Failed to delete instructor:", error);
      alert("Failed to delete instructor. Please try again.");
    }
  };

  const handleOpenReadModal = (instructor) => {
    setSelectedInstructor(instructor);
    setReadModalOpen(true);
  };

  const handleCloseReadModal = () => {
    setReadModalOpen(false);
    setSelectedInstructor(null);
  };

  const handleOpenUpdateModal = (instructor) => {
    setSelectedInstructor(instructor);
    setUpdateModalOpen(true);
  };

  const handleCloseUpdateModal = () => {
    setUpdateModalOpen(false);
    setSelectedInstructor(null);
  };

  const handleInstructorAdded = () => {
    setAddModalOpen(false);
    loadInstructors();
  };

  const handleInstructorUpdated = () => {
    handleCloseUpdateModal();
    loadInstructors();
  };

  const totalPages = Math.ceil(totalInstructors / PAGE_SIZE);

  return (
    <div className="p-8 bg-gray-50 min-h-screen rounded-lg">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-gray-800">
          Instructors
          <span className="ml-2 text-lg font-normal text-gray-500 bg-gray-200 rounded-full px-3 py-1">
            {totalInstructors}
          </span>
        </h1>
        <div className="flex items-center space-x-4">
          <button
            onClick={() => setAddModalOpen(true)}
            className="bg-gray-800 text-white font-bold py-2 px-4 rounded-lg hover:bg-gray-700"
          >
            Add Instructor
          </button>

          <div className="relative">
            <FaSearch className="absolute top-1/2 left-3 transform -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search by name or job title..."
              className="pl-10 pr-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 w-64"
              value={globalSearchTerm}
              onChange={(e) => {
                setGlobalSearchTerm(e.target.value);
                setCurrentPage(1);
              }}
            />
          </div>
        </div>
      </div>

      <div className="bg-white shadow-md overflow-hidden">
        <table className="min-w-full">
          <thead className="bg-gray-100">
            <tr>
              <th className="py-3 px-6 text-left text-sm font-semibold text-gray-600">
                Name
              </th>
              <th className="py-3 px-6 text-left text-sm font-semibold text-gray-600">
                Job Title
              </th>
              <th className="py-3 px-6 text-left text-sm font-semibold text-gray-600">
                Rate
              </th>
              <th className="py-3 px-6 text-left text-sm font-semibold text-gray-600">
                Action
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {isLoading ? (
              <tr>
                <td colSpan="4" className="text-center py-8 text-gray-500">
                  Loading...
                </td>
              </tr>
            ) : instructors.length === 0 ? (
              <tr>
                <td colSpan="4" className="text-center py-8 text-gray-500">
                  No instructors found.
                </td>
              </tr>
            ) : (
              instructors.map((instructor) => (
                <tr key={instructor.id} className="hover:bg-gray-50">
                  <td className="py-4 px-6 text-gray-800">{instructor.name}</td>
                  <td className="py-4 px-6 text-gray-600">
                    {jobTitleMap[instructor.jobTitle] || "Unknown"}
                  </td>
                  <td className="py-4 px-6">
                    <StarRating rating={instructor.rating} />
                  </td>
                  <td className="py-4 px-6">
                    <div className="flex items-center space-x-4">
                      <button
                        onClick={() => handleOpenReadModal(instructor)}
                        className="text-blue-500 hover:text-blue-700"
                      >
                        <FiEye />
                      </button>
                      <button
                        onClick={() => handleOpenUpdateModal(instructor)}
                        className="text-blue-500 hover:text-blue-700"
                      >
                        <CiEdit />
                      </button>
                      <button
                        onClick={() => handleOpenDeleteModal(instructor)}
                        className="text-red-500 hover:text-red-700"
                      >
                        <LuTrash />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {totalPages > 1 && (
        <div className="flex justify-center mt-8">
          <nav className="inline-flex rounded-lg border border-gray-200 shadow-sm">
            <button
              onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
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
                      ? "font-bold text-gray-900 bg-gray-100"
                      : "text-gray-700 hover:bg-gray-50"
                  } focus:outline-none`}
                >
                  {page}
                </button>
              );
            })}

            <button
              onClick={() =>
                setCurrentPage((prev) => Math.min(prev + 1, totalPages))
              }
              disabled={currentPage === totalPages}
              className="inline-flex items-center justify-center px-4 py-2 text-gray-700 hover:bg-gray-50 focus:outline-none rounded-r-lg border-l border-gray-200 disabled:opacity-50"
            >
              <FaChevronRight size={12} />
            </button>
          </nav>
        </div>
      )}

      <AddInstructorModal
        isOpen={isAddModalOpen}
        onClose={() => setAddModalOpen(false)}
        onInstructorAdded={handleInstructorAdded}
      />

      <UpdateInstructorModal
        isOpen={isUpdateModalOpen}
        onClose={handleCloseUpdateModal}
        instructorToUpdate={selectedInstructor}
        onInstructorUpdated={handleInstructorUpdated}
      />

      <ReadInstructorModal
        isOpen={isReadModalOpen}
        onClose={handleCloseReadModal}
        instructor={selectedInstructor}
      />
      <DeleteInstructorModal
        isOpen={isDeleteModalOpen}
        onClose={handleCloseDeleteModal}
        onConfirm={handleConfirmDelete}
        instructorName={selectedInstructor?.name}
      />
    </div>
  );
}

export default InstructorsPage;
