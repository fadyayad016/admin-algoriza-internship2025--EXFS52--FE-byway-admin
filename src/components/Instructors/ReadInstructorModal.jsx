import React from "react";
import { FaTimes } from "react-icons/fa";
import { IoStarSharp } from "react-icons/io5";

const API_BASE_URL = "https://localhost:7104";

const StarRatingDisplay = ({ rating }) => {
  const totalStars = 5;
  return (
    <div className="flex items-center space-x-1 mt-3">
      {[...Array(totalStars)].map((_, index) => (
        <IoStarSharp
          key={index}
          className={`text-2xl ${
            index < rating ? "text-yellow-400" : "text-gray-300"
          }`}
        />
      ))}
    </div>
  );
};

function ReadInstructorModal({ isOpen, onClose, instructor }) {
  if (!isOpen || !instructor) {
    return null;
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
      <div className="bg-white rounded-2xl shadow-xl p-8 w-full max-w-lg relative">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-gray-600"
        >
          <FaTimes size={20} />
        </button>
        <h2 className="text-2xl font-bold text-gray-800 mb-6">
          View Instructor{" "}
        </h2>

        <div className="mb-6">
          <div className="relative inline-block">
            <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center overflow-hidden border-2 border-transparent">
              {instructor.imagePathUrl ? (
                <img
                  src={`${API_BASE_URL}${instructor.imagePathUrl}`}
                  alt="Instructor"
                  className="w-full h-full object-cover"
                />
              ) : (
                <span className="text-4xl font-bold text-gray-500">
                  {instructor.name ? instructor.name[0].toUpperCase() : "?"}
                </span>
              )}
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Name
            </label>
            <input
              type="text"
              readOnly
              disabled
              className="w-full px-4 py-2 border rounded-lg bg-gray-100 cursor-not-allowed"
              value={instructor.name || ""}
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Job Title
              </label>
              <select
                disabled
                className="w-full px-4 py-2 border rounded-lg bg-gray-100 cursor-not-allowed appearance-none"
                value={instructor.jobTitle?.toString() || ""}
              >
                <option value="">Choose</option>
                <option value="0">Full Stack Developer</option>
                <option value="1">Frontend Developer</option>
                <option value="2">Backend Developer</option>
                <option value="3">UI/UX Designer</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Rate
              </label>
              <StarRatingDisplay rating={instructor.rating || 0} />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Description
            </label>
            <textarea
              readOnly
              disabled
              className="w-full px-4 py-2 border border-gray-300 rounded-lg h-28 resize-none bg-gray-100 cursor-not-allowed"
              value={instructor.description || ""}
            ></textarea>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ReadInstructorModal;
