import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaTrash, FaPlusCircle, FaArrowLeft } from 'react-icons/fa';
import { GoUpload } from "react-icons/go";
import { BsTypeBold, BsTypeItalic, BsTypeUnderline, BsLink45Deg, BsListOl, BsListUl, BsQuote } from "react-icons/bs";

import { addCourse } from '../services/courseService';
import { fetchInstructors } from '../services/instructorService';
import { fetchCategories } from '../services/categoryService';

const TextEditorToolbar = () => (
    <div className="flex items-center space-x-3 border-b border-gray-200 pb-2 mb-2">
        <button className="text-gray-500 hover:text-gray-800"><BsTypeBold size={18} /></button>
        <button className="text-gray-500 hover:text-gray-800"><BsTypeItalic size={18} /></button>
        <button className="text-gray-500 hover:text-gray-800"><BsTypeUnderline size={18} /></button>
        <div className="w-[1px] h-5 bg-gray-200"></div>
        <button className="text-gray-500 hover:text-gray-800"><BsListUl size={18} /></button>
        <button className="text-gray-500 hover:text-gray-800"><BsListOl size={18} /></button>
        <div className="w-[1px] h-5 bg-gray-200"></div>
        <button className="text-gray-500 hover:text-gray-800"><BsLink45Deg size={20} /></button>
        <button className="text-gray-500 hover:text-gray-800"><BsQuote size={18} /></button>
    </div>
);
const StarRatingInput = ({ rating, setRating }) => (
    <div className="flex items-center">
        {[1, 2, 3, 4, 5].map((star) => (
            <span
                key={star}
                className={`cursor-pointer text-2xl ${rating >= star ? 'text-yellow-400' : 'text-gray-300'}`}
                onClick={() => setRating(star)}
                style={{ transition: 'color 150ms' }}
            >
                &#9733;
            </span>
        ))}
    </div>
);
const courseLevels = ['AllLevels', 'Beginner', 'Intermediate', 'Expert'];



const CourseDetailsForm = ({ handleNextStep, onCancel, courseData, setCourseData, instructors, categories, handleImageChange, imagePreview, errors }) => {
    const handleChange = (e) => {
        const { name, value } = e.target;
        setCourseData(prev => ({ ...prev, [name]: value }));
    };
    const handleRatingChange = (newRating) => {
        setCourseData(prev => ({...prev, rating: newRating }));
    };
    const fileInputRef = useRef(null);

    return (
        <>
            <h2 className="text-xl font-bold text-gray-800">Add Course <span className="text-gray-500 font-normal">Step 1 of 2</span></h2>
            <p className="text-sm text-gray-500 mb-6">Course details</p>
            
            <div className={`border rounded-lg mb-6 ${errors.imageFile ? 'border-red-400' : 'border-gray-200'}`}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center p-4">
                    <div className="bg-gray-50 rounded-lg p-6 text-center h-full flex flex-col justify-center items-center cursor-pointer" onClick={() => fileInputRef.current.click()}>
                        {imagePreview ? <img src={imagePreview} alt="Course preview" className="max-h-32 rounded-lg" /> : (<><GoUpload className="text-gray-400 text-3xl mb-2" /><p className="text-sm text-gray-600">Upload Image</p></>)}
                        <input type="file" ref={fileInputRef} onChange={handleImageChange} className="hidden" accept="image/png, image/jpeg, image/jpg, image/gif"/>
                    </div>
                    <div>
                        <p className="text-sm font-medium text-gray-700">Size: 700x430 pixels</p>
                        <p className="text-xs text-gray-500 mb-4">File Support: .jpg, .jpeg, .png, or .gif</p>
                        <button onClick={() => fileInputRef.current.click()} className="bg-blue-50 text-blue-700 font-semibold py-2 px-4 rounded-lg border border-blue-200 hover:bg-blue-100 text-sm">Upload Image</button>
                    </div>
                </div>
                {errors.imageFile && <p className="text-red-500 text-xs p-4 pt-0">{errors.imageFile}</p>}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-4">
                <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-gray-600 mb-1">Course Name</label>
                    <input type="text" name="name" value={courseData.name} onChange={handleChange} placeholder="Write here" className={`w-full p-2.5 border rounded-lg text-sm ${errors.name ? 'border-red-400' : 'border-gray-200'}`} />
                    {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
                </div>
                
                <div>
                    <label className="block text-sm font-medium text-gray-600 mb-1">Category</label>
                    <select name="categoryId" value={courseData.categoryId} onChange={handleChange} className={`w-full p-2.5 border rounded-lg text-sm ${errors.categoryId ? 'border-red-400' : 'border-gray-200'}`}>
                        <option value="">Choose Category</option>
                        {categories.map(cat => (<option key={cat.id} value={cat.id}>{cat.name}</option>))}
                    </select>
                    {errors.categoryId && <p className="text-red-500 text-xs mt-1">{errors.categoryId}</p>}
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-600 mb-1">Level</label>
                    <select name="level" value={courseData.level} onChange={handleChange} className={`w-full p-2.5 border rounded-lg text-sm ${errors.level ? 'border-red-400' : 'border-gray-200'}`}>
                        <option value="">Choose Level</option>
                        {courseLevels.map(level => (<option key={level} value={level}>{level}</option>))}
                    </select>
                    {errors.level && <p className="text-red-500 text-xs mt-1">{errors.level}</p>}
                </div>
                
                <div>
                    <label className="block text-sm font-medium text-gray-600 mb-1">Instructor</label>
                    <select name="instructorId" value={courseData.instructorId} onChange={handleChange} className={`w-full p-2.5 border rounded-lg text-sm ${errors.instructorId ? 'border-red-400' : 'border-gray-200'}`}>
                        <option value="">Choose</option>
                        {instructors.map(inst => (<option key={inst.id} value={inst.id}>{inst.name}</option>))}
                    </select>
                    {errors.instructorId && <p className="text-red-500 text-xs mt-1">{errors.instructorId}</p>}
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-600 mb-1">Cost</label>
                    <input type="number" name="price" value={courseData.price} onChange={handleChange} placeholder="e.g. 49.99" className={`w-full p-2.5 border rounded-lg text-sm ${errors.price ? 'border-red-400' : 'border-gray-200'}`} />
                    {errors.price && <p className="text-red-500 text-xs mt-1">{errors.price}</p>}
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-600 mb-1">Total hours</label>
                    <input type="number" name="totalHours" value={courseData.totalHours} onChange={handleChange} placeholder="e.g. 12" className={`w-full p-2.5 border rounded-lg text-sm ${errors.totalHours ? 'border-red-400' : 'border-gray-200'}`} />
                    {errors.totalHours && <p className="text-red-500 text-xs mt-1">{errors.totalHours}</p>}
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-600 mb-1">Rate</label>
                    <StarRatingInput rating={courseData.rating} setRating={handleRatingChange} />
                    {errors.rating && <p className="text-red-500 text-xs mt-1">{errors.rating}</p>}
                </div>

                <div className="md:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-x-6">
                    <div className={`border rounded-lg p-3 ${errors.description ? 'border-red-400' : 'border-gray-200'}`}>
                        <label className="block text-sm font-medium text-gray-600 mb-2">Description</label>
                        <TextEditorToolbar />
                        <textarea name="description" value={courseData.description} onChange={handleChange} placeholder="Write here" rows="3" className="w-full border-none focus:ring-0 text-sm"></textarea>
                        {errors.description && <p className="text-red-500 text-xs mt-1">{errors.description}</p>}
                    </div>
                    <div className={`border rounded-lg p-3 ${errors.certification ? 'border-red-400' : 'border-gray-200'}`}>
                        <label className="block text-sm font-medium text-gray-600 mb-2">Certification</label>
                        <TextEditorToolbar />
                        <textarea name="certification" value={courseData.certification} onChange={handleChange} placeholder="Write here" rows="3" className="w-full border-none focus:ring-0 text-sm"></textarea>
                        {errors.certification && <p className="text-red-500 text-xs mt-1">{errors.certification}</p>}
                    </div>
                </div>
            </div>
            <div className="flex justify-end space-x-4 mt-8">
                <button onClick={onCancel} className="bg-red-50 text-red-600 font-bold py-2.5 px-6 rounded-lg hover:bg-red-100">Cancel</button>
                <button onClick={handleNextStep} className="bg-gray-900 text-white font-bold py-2.5 px-6 rounded-lg hover:bg-gray-700">Next</button>
            </div>
        </>
    );
};


const AddContentForm = ({ prevStep, onCancel, courseData, setCourseData, handleSubmit, errors }) => {
    const handleContentChange = (index, e) => {
        const { name, value } = e.target;
        const updatedContents = [...courseData.contents];
        updatedContents[index][name] = value;
        setCourseData(prev => ({ ...prev, contents: updatedContents }));
    };
    const addField = () => {
        setCourseData(prev => ({...prev, contents: [...prev.contents, { name: '', lecturesNumber: '', timeInMinutes: '' }]}));
    };
    const removeField = (index) => {
        const updatedContents = courseData.contents.filter((_, i) => i !== index);
        setCourseData(prev => ({ ...prev, contents: updatedContents }));
    };

    return (
        <>
            <h2 className="text-xl font-bold text-gray-800 flex items-center"><button onClick={prevStep} className="mr-3 hover:text-gray-600"><FaArrowLeft /></button>Add Course <span className="text-gray-500 font-normal ml-2">Step 2 of 2</span></h2>
            <p className="text-sm text-gray-500 mb-6 ml-9">Add Content</p>

            {errors.contents && typeof errors.contents === 'string' && <p className="text-red-500 text-sm mb-4">{errors.contents}</p>}

            {courseData.contents.map((content, index) => {
                const contentErrors = errors.contents && Array.isArray(errors.contents) && errors.contents[index] ? errors.contents[index] : {};
                return (
                    <div key={index} className={`bg-white border rounded-lg p-5 mb-5 ${Object.keys(contentErrors).length > 0 ? 'border-red-400' : 'border-gray-200'}`}>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-4">
                            <div className="md:col-span-2">
                                <label className="block text-sm font-medium text-gray-600 mb-1">Name</label>
                                <input type="text" name="name" value={content.name} onChange={(e) => handleContentChange(index, e)} placeholder="Write here" className={`w-full p-2.5 border rounded-lg text-sm ${contentErrors.name ? 'border-red-400' : 'border-gray-200'}`} />
                                {contentErrors.name && <p className="text-red-500 text-xs mt-1">{contentErrors.name}</p>}
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-600 mb-1">Lectures Number</label>
                                <input type="number" name="lecturesNumber" value={content.lecturesNumber} onChange={(e) => handleContentChange(index, e)} placeholder="e.g. 5" className={`w-full p-2.5 border rounded-lg text-sm ${contentErrors.lecturesNumber ? 'border-red-400' : 'border-gray-200'}`} />
                                {contentErrors.lecturesNumber && <p className="text-red-500 text-xs mt-1">{contentErrors.lecturesNumber}</p>}
                                {courseData.contents.length > 1 && (<button onClick={() => removeField(index)} className="flex items-center space-x-1 text-red-500 hover:text-red-700 text-xs font-semibold mt-2"><FaTrash /><span>Remove</span></button>)}
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-600 mb-1">Time (in minutes)</label>
                                <input type="number" name="timeInMinutes" value={content.timeInMinutes} onChange={(e) => handleContentChange(index, e)} placeholder="e.g. 45" className={`w-full p-2.5 border rounded-lg text-sm ${contentErrors.timeInMinutes ? 'border-red-400' : 'border-gray-200'}`} />
                                {contentErrors.timeInMinutes && <p className="text-red-500 text-xs mt-1">{contentErrors.timeInMinutes}</p>}
                            </div>
                        </div>
                    </div>
                )
            })}
            
            <button onClick={addField} className="w-full bg-gray-50 text-gray-600 font-semibold py-3 px-4 rounded-lg border-2 border-dashed border-gray-300 hover:bg-gray-100 flex items-center justify-center"><FaPlusCircle className="mr-2" /> Add Another Content</button>
            <div className="flex justify-end space-x-4 mt-8"><button onClick={onCancel} className="bg-red-50 text-red-600 font-bold py-2.5 px-6 rounded-lg hover:bg-red-100">Cancel</button><button onClick={handleSubmit} className="bg-gray-900 text-white font-bold py-2.5 px-6 rounded-lg hover:bg-gray-700">Add Course</button></div>
        </>
    );
};

function AddCoursePage() {
    const [step, setStep] = useState(1);
    const navigate = useNavigate();
    const [courseData, setCourseData] = useState({
        name: '', description: '', price: '', rating: 0, level: '', totalHours: '',
        certification: '', instructorId: '', categoryId: '',
        contents: [{ name: '', lecturesNumber: '', timeInMinutes: '' }]
    });
    const [imageFile, setImageFile] = useState(null);
    const [imagePreview, setImagePreview] = useState('');
    const [instructors, setInstructors] = useState([]);
    const [categories, setCategories] = useState([]);
    const [errors, setErrors] = useState({}); 

    useEffect(() => {
        const loadInitialData = async () => {
            try {
                const instructorResponse = await fetchInstructors({ pageSize: 100 });
                setInstructors(instructorResponse.items || []);
            } catch (error) { console.error("Failed to fetch instructors:", error); }
            try {
                const categoryResponse = await fetchCategories();
                setCategories(categoryResponse || []);
            } catch (error) { console.error("Failed to fetch categories:", error); }
        };
        loadInitialData();
    }, []);


    const handleCancel = () => { navigate('/courses'); };
    const prevStep = () => setStep(1);

    const handleImageChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setImageFile(file);
            setImagePreview(URL.createObjectURL(file));
        }
    };

    const validate = (currentStep) => {
        const newErrors = {};
        const { name, description, price, rating, level, totalHours, certification, instructorId, categoryId, contents } = courseData;

        if (currentStep === 1) {
            if (!name) newErrors.name = "Course name is required.";
            else if (name.length > 200) newErrors.name = "Course name cannot exceed 200 characters.";

            if (!description) newErrors.description = "Course description is required.";
            else if (description.length > 2000) newErrors.description = "Course description cannot exceed 2000 characters.";
            
            if (price === '' || parseFloat(price) < 0) newErrors.price = "Price must be a non-negative value.";
            if (!rating || rating < 1 || rating > 5) newErrors.rating = "Rating must be between 1 and 5.";
            if (!level) newErrors.level = "A valid course level is required.";
            if (!totalHours || parseInt(totalHours) <= 0) newErrors.totalHours = "Total hours must be a positive value.";

            if (!certification) newErrors.certification = "Certification information is required.";
            else if (certification.length > 300) newErrors.certification = "Certification info cannot exceed 300 characters.";

            if (!instructorId) newErrors.instructorId = "A valid instructor is required.";
            if (!categoryId) newErrors.categoryId = "A valid category is required.";
            
            if (!imageFile) newErrors.imageFile = "An image is required.";
            else {
                if (imageFile.size > 5 * 1024 * 1024) newErrors.imageFile = "Image size must not exceed 5 MB.";
                if (!["image/jpeg", "image/png", "image/gif"].includes(imageFile.type)) newErrors.imageFile = "Invalid image format (JPG, PNG, GIF).";
            }
        }

        if (currentStep === 2) {
            if (!contents || contents.length === 0) {
                newErrors.contents = "At least one content item is required.";
            } else {
                const contentErrors = [];
                contents.forEach((content, index) => {
                    const itemErrors = {};
                    if (!content.name) itemErrors.name = "Content name is required.";
                    else if (content.name.length > 100) itemErrors.name = "Content name cannot exceed 100 characters.";

                    if (!content.lecturesNumber || parseInt(content.lecturesNumber) <= 0) itemErrors.lecturesNumber = "Lectures number must be positive.";
                    if (!content.timeInMinutes || parseInt(content.timeInMinutes) <= 0) itemErrors.timeInMinutes = "Time in minutes must be positive.";
                    
                    if (Object.keys(itemErrors).length > 0) {
                        contentErrors[index] = itemErrors;
                    }
                });
                if(contentErrors.length > 0) newErrors.contents = contentErrors;
            }
        }
        
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleNextStep = () => {
        if (validate(1)) {
            setStep(2);
        }
    };
    
    const handleSubmit = async () => {
        if (validate(1) && validate(2)) {
            try {
                await addCourse({ ...courseData, imageFile });
                navigate('/courses');
            } catch (error) {
                console.error("Failed to add course:", error);
               
            }
        }
    };

    return (
        <div className="p-4 sm:p-6 lg:p-8 bg-gray-50 min-h-screen">
            <div className="max-w-4xl mx-auto bg-white p-6 sm:p-8 rounded-2xl shadow-lg">
                {step === 1 ? (
                    <CourseDetailsForm 
                        handleNextStep={handleNextStep} 
                        onCancel={handleCancel} 
                        courseData={courseData} 
                        setCourseData={setCourseData} 
                        instructors={instructors} 
                        categories={categories}
                        handleImageChange={handleImageChange} 
                        imagePreview={imagePreview}
                        errors={errors} 
                    />
                ) : (
                    <AddContentForm 
                        prevStep={prevStep} 
                        onCancel={handleCancel} 
                        courseData={courseData} 
                        setCourseData={setCourseData} 
                        handleSubmit={handleSubmit}
                        errors={errors} 
                    />
                )}
            </div>
        </div>
    );
}

export default AddCoursePage;