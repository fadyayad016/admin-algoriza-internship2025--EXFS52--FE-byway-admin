import React, { useState, useRef, useEffect } from "react";
import { FaCamera, FaTimes } from "react-icons/fa";
import { IoStarSharp } from "react-icons/io5";

import { updateInstructor } from "../../services/instructorService";

const API_BASE_URL = "https://localhost:7104"; 

const ModalStarRatingInput = ({ rating, setRating }) => {
  const totalStars = 5;
  return (
    <div className="flex items-center space-x-1 mt-3">
      {[...Array(totalStars)].map((_, index) => {
        const starValue = index + 1;
        return (
          <IoStarSharp
            key={index}
            className={`cursor-pointer text-2xl ${
              starValue <= rating ? "text-yellow-400" : "text-gray-300"
            }`}
            onClick={() => setRating(starValue)}
          />
        );
      })}
    </div>
  );
};

function UpdateInstructorModal({
  isOpen,
  onClose,
  onInstructorUpdated,
  instructorToUpdate,
}) {
  const [name, setName] = useState("");
  const [jobTitle, setJobTitle] = useState("");
  const [description, setDescription] = useState("");
  const [rating, setRating] = useState(0);

  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const fileInputRef = useRef(null);

  const [errors, setErrors] = useState({});

  useEffect(() => {
    console.log("Data received by modal:", instructorToUpdate);

    if (instructorToUpdate) {
      setName(instructorToUpdate.name || "");
      setDescription(instructorToUpdate.description || "");
      setRating(instructorToUpdate.rating || 0);
      setJobTitle(instructorToUpdate.jobTitle?.toString() || "");

      if (instructorToUpdate.imagePathUrl) {
        setImagePreview(`${API_BASE_URL}${instructorToUpdate.imagePathUrl}`);
      } else {
        setImagePreview(null);
      }

      setImageFile(null); 
      setErrors({});
    }
  }, [instructorToUpdate]);

  if (!isOpen) {
    return null;
  }

  const handleClose = () => {
    onClose();
  };

  const clearError = (fieldName) => {
    if (errors[fieldName]) {
      setErrors((prevErrors) => {
        const newErrors = { ...prevErrors };
        delete newErrors[fieldName];
        return newErrors;
      });
    }
  };

  const handleImageClick = () => {
    fileInputRef.current.click();
  };

  const handleFileChange = (event) => {
    const file = event.target.files[0];
    if (file) {
      setImageFile(file);
      setImagePreview(URL.createObjectURL(file));
      clearError("image");
    }
  };

  const validateForm = () => {
    const newErrors = {};
    if (!name.trim()) newErrors.name = "Name is required.";
    if (!jobTitle) newErrors.jobTitle = "Job title is required.";
    if (rating === 0) newErrors.rating = "A rating is required.";
    return newErrors;
  };

  const handleUpdate = async () => {
    const formErrors = validateForm();
    if (Object.keys(formErrors).length > 0) {
      setErrors(formErrors);
      return;
    }

    const formData = new FormData();
    formData.append("Name", name);
    formData.append("JobTitle", parseInt(jobTitle, 10));
    formData.append("Description", description);
    formData.append("Rating", rating);

    if (imageFile) {
      formData.append("Image", imageFile);
    }

    try {
      const updatedInstructor = await updateInstructor(
        instructorToUpdate.id,
        formData
      );
      if (onInstructorUpdated) {
        onInstructorUpdated(updatedInstructor);
      }
      handleClose();
    } catch (error) {
      console.error("Failed to update instructor:", error);
      alert("Failed to update instructor. Please try again.");
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
      <div className="bg-white rounded-2xl shadow-xl p-8 w-full max-w-lg relative">
        <button
          onClick={handleClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-gray-600"
        >
          <FaTimes size={20} />
        </button>
        <h2 className="text-2xl font-bold text-gray-800 mb-6">
          Update Instructor
        </h2>

        <div className="mb-6">
          <div className="relative inline-block">
            <input
              type="file"
              ref={fileInputRef}
              onChange={handleFileChange}
              style={{ display: "none" }}
              accept="image/*"
            />
            <div
              className={`w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center cursor-pointer overflow-hidden border-2 ${
                errors.image ? "border-red-500" : "border-transparent"
              }`}
              onClick={handleImageClick}
            >
              {imagePreview ? (
                <img
                  src={imagePreview}
                  alt="Instructor Preview"
                  className="w-full h-full object-cover"
                />
              ) : name ? (
                <span className="text-4xl font-bold text-gray-500">
                  {name.charAt(0).toUpperCase()}
                </span>
              ) : (
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-12 w-12 text-gray-400"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1}
                    d="M4 16l4.586-4.586a2 20 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                  />
                </svg>
              )}
            </div>
            <button
              className="absolute bottom-0 right-0 bg-blue-500 text-white rounded-full p-2 hover:bg-blue-600"
              onClick={handleImageClick}
            >
              <FaCamera size={14} />
            </button>
          </div>
          {errors.image && (
            <div className="text-red-500 text-sm mt-2">{errors.image}</div>
          )}
        </div>

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Name
            </label>
            <input
              type="text"
              placeholder="Write here"
              className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 ${
                errors.name ? "border-red-500" : "border-gray-300"
              }`}
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                clearError("name");
              }}
            />
            {errors.name && (
              <span className="text-red-500 text-sm mt-1">{errors.name}</span>
            )}
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Job Title
              </label>
              <select
                className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 ${
                  errors.jobTitle ? "border-red-500" : "border-gray-300"
                }`}
                value={jobTitle}
                onChange={(e) => {
                  setJobTitle(e.target.value);
                  clearError("jobTitle");
                }}
              >
                <option value="">Choose</option>
                <option value="0">Full Stack Developer</option>
                <option value="1">Frontend Developer</option>
                <option value="2">Backend Developer</option>
                <option value="3">UI/UX Designer</option>
              </select>
              {errors.jobTitle && (
                <span className="text-red-500 text-sm mt-1">
                  {errors.jobTitle}
                </span>
              )}
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Rate
              </label>
              <ModalStarRatingInput
                rating={rating}
                setRating={(newRating) => {
                  setRating(newRating);
                  clearError("rating");
                }}
              />
              {errors.rating && (
                <span className="text-red-500 text-sm mt-1">
                  {errors.rating}
                </span>
              )}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Description
            </label>
            <textarea
              placeholder="Write here"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg h-28 resize-none focus:outline-none focus:ring-2 focus:ring-indigo-500"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            ></textarea>
          </div>
        </div>

        <div className="flex justify-center space-x-2 mt-8">
          <button
            onClick={handleClose}
            className="px-6 py-2 bg-gray-100 text-gray-700 font-semibold rounded-lg hover:bg-gray-200"
          >
            Cancel
          </button>
          <button
            onClick={handleUpdate}
            className="w-full px-6 py-1 bg-gray-800 text-white font-semibold rounded-lg hover:bg-gray-700 text-lg"
          >
            Update
          </button>
        </div>
      </div>
    </div>
  );
}

export default UpdateInstructorModal;
