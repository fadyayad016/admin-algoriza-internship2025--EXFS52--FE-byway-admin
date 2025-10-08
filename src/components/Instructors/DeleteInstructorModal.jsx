import React from 'react';
import { FaTimes, FaExclamationTriangle } from 'react-icons/fa'; 
import { LuTrash } from 'react-icons/lu';

function DeleteInstructorModal({ isOpen, onClose, onConfirm, instructorName, error }) {
  if (!isOpen) {
    return null;
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
      <div className="bg-white rounded-2xl shadow-xl p-8 w-full max-w-md relative text-center">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-gray-600"
        >
          <FaTimes size={20} />
        </button>

        <div className="flex justify-center mb-6">
          <div className="bg-red-100 rounded-full p-4">
            <div className="bg-red-200 rounded-full p-3">
              {error ? (
                <FaExclamationTriangle className="text-red-500" size={32} />
              ) : (
                <LuTrash className="text-red-500" size={32} />
              )}
            </div>
          </div>
        </div>

        {error ? (
          <>
            <h2 className="text-xl font-semibold text-gray-800 mb-2">Deletion Failed</h2>
            <p className="text-gray-600 mb-8">{error}</p>
          </>
        ) : (
         <h2 className="text-xl font-semibold text-gray-500 mb-2">
  Are you sure you want to delete this Instructor{' '}
  <strong className="text-gray-700">{instructorName}</strong>?
</h2>
        )}

        {error ? (
          <div className="flex justify-center">
            <button
              onClick={onClose}
              className="px-8 py-3 bg-gray-800 text-white font-semibold rounded-lg hover:bg-gray-700 w-full"
            >
              OK
            </button>
          </div>
        ) : (
          <div className="flex justify-center space-x-4">
            <button
              onClick={onClose}
              className="px-8 py-3 bg-gray-200 text-gray-800 font-semibold rounded-lg hover:bg-gray-300 w-full"
            >
              Cancel
            </button>
            <button
              onClick={onConfirm}
              className="px-8 py-3 bg-red-500 text-white font-semibold rounded-lg hover:bg-red-600 w-full"
            >
              Delete
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default DeleteInstructorModal;

