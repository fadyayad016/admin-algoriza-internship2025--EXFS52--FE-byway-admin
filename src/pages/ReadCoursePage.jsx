import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { FaArrowLeft, FaStar } from 'react-icons/fa';
import { getCourseById } from '../services/courseService';

const API_BASE_URL = 'https://localhost:7104';

const CourseDetailsDisplay = ({ course, nextStep, onBack }) => {
    const imageUrl = course.imagePath 
        ? `${API_BASE_URL}/${course.imagePath}` 
        : 'https://placehold.co/700x430?text=No+Image';

    const DisplayField = ({ label, value }) => (
        <div>
            <label className="block text-sm font-medium text-gray-500 mb-1">{label}</label>
            <p className="text-gray-800 bg-gray-50 p-2.5 rounded-lg min-h-[42px]">{value || 'N/A'}</p>
        </div>
    );
    
    const DisplayTextArea = ({ label, value }) => (
        <div className="border rounded-lg p-3 h-full">
            <label className="block text-sm font-medium text-gray-500 mb-2">{label}</label>
            <p className="text-gray-800 text-sm whitespace-pre-wrap">{value || 'No description provided.'}</p>
        </div>
    );

    return (
        <>
            <h2 className="text-xl font-bold text-gray-800">View Course Details <span className="text-gray-500 font-normal">Step 1 of 2</span></h2>
            <p className="text-sm text-gray-500 mb-6">Course details</p>
            
            <div className="border rounded-lg mb-6 p-4">
                <img src={imageUrl} alt={course.name} className="max-h-56 w-full object-cover rounded-lg" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-5">
                <div className="md:col-span-2"><DisplayField label="Course Name" value={course.name} /></div>
                <DisplayField label="Category" value={course.categoryName} />
                <DisplayField label="Level" value={course.level} />
                <DisplayField label="Instructor" value={course.instructorName} />
                <DisplayField label="Cost" value={`$${course.price ? course.price.toFixed(2) : '0.00'}`} />
                <DisplayField label="Total Hours" value={`${course.totalHours} hours`} />
                <div>
                     <label className="block text-sm font-medium text-gray-500 mb-1">Rating</label>
                     <div className="flex items-center text-yellow-400 text-2xl">
                        {[...Array(5)].map((_, i) => ( <FaStar key={i} className={i < course.rating ? 'text-yellow-400' : 'text-gray-300'} />))}
                     </div>
                </div>
                <div className="md:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-x-6">
                    <DisplayTextArea label="Description" value={course.description} />
                    <DisplayTextArea label="Certification" value={course.certification} />
                </div>
            </div>
            <div className="flex justify-end space-x-4 mt-8">
                <button onClick={onBack} className="bg-gray-200 text-gray-800 font-bold py-2.5 px-6 rounded-lg hover:bg-gray-300">Back to Courses</button>
                <button onClick={nextStep} className="bg-gray-800 text-white font-bold py-2.5 px-6 rounded-lg hover:bg-gray-700">Next</button>
            </div>
        </>
    );
};

const ContentDisplay = ({ course, prevStep, onBack }) => {
    const DisplayField = ({ label, value }) => (
        <div>
            <label className="block text-sm font-medium text-gray-500 mb-1">{label}</label>
            <p className="text-gray-800 bg-gray-50 p-2.5 rounded-lg min-h-[42px]">{value || 'N/A'}</p>
        </div>
    );

    return (
        <>
            <h2 className="text-xl font-bold text-gray-800 flex items-center">
                <button onClick={prevStep} className="mr-3 hover:text-gray-600"><FaArrowLeft /></button>
                View Course Content <span className="text-gray-500 font-normal ml-2">Step 2 of 2</span>
            </h2>
            <p className="text-sm text-gray-500 mb-6 ml-9">Course curriculum</p>

            {course.contents && course.contents.length > 0 ? (
                course.contents.map((content, index) => (
                    <div key={index} className="bg-white border border-gray-200 rounded-lg p-5 mb-5">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-4">
                            <div className="md:col-span-2">
                                <DisplayField label="Name" value={content.name} />
                            </div>
                            <div>
                                <DisplayField label="Lectures Number" value={content.lecturesNumber} />
                            </div>
                            <div>
                                <DisplayField label="Time (in minutes)" value={content.timeInMinutes} />
                            </div>
                        </div>
                    </div>
                ))
            ) : (
                <div className="text-center py-10 text-gray-500 border-2 border-dashed rounded-lg">
                    <p>No content has been added for this course.</p>
                </div>
            )}
            <div className="flex justify-end space-x-4 mt-8">
                 <button onClick={onBack} className="bg-gray-800 text-white font-bold py-2.5 px-6 rounded-lg hover:bg-gray-700">Back to Courses</button>
            </div>
        </>
    );
};


function ReadCoursePage() {
    const { id } = useParams(); 
    const navigate = useNavigate();
    const [step, setStep] = useState(1);
    const [courseData, setCourseData] = useState(null);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const loadCourse = async () => {
            try {
                const response = await getCourseById(id);
                setCourseData(response);
            } catch (error) {
                console.error("Failed to load course data:", error);
            } finally {
                setIsLoading(false);
            }
        };
        loadCourse();
    }, [id]);

    const handleBack = () => navigate('/courses');

    if (isLoading) {
        return <div className="p-8 text-center"><p>Loading course data...</p></div>;
    }
    
    if (!courseData) {
        return <div className="p-8 text-center text-red-500"><p>Failed to load course data. The course may not exist.</p></div>;
    }

    return (
        <div className="p-4 sm:p-6 lg:p-8 bg-gray-50 min-h-screen">
            <div className="max-w-4xl mx-auto bg-white p-6 sm:p-8 rounded-2xl shadow-lg">
                {step === 1 ? (
                    <CourseDetailsDisplay 
                        course={courseData} 
                        nextStep={() => setStep(2)}
                        onBack={handleBack}
                    />
                ) : (
                    <ContentDisplay 
                        course={courseData} 
                        prevStep={() => setStep(1)}
                        onBack={handleBack}
                    />
                )}
            </div>
        </div>
    );
}

export default ReadCoursePage;

