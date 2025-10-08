import api from '../api/api'; 



export const getCourses = async (params = {}) => {
  const response = await api.get('/Course', { params });
  return response.data;
};


export const getCourseById = async (id) => {
  const response = await api.get(`/Course/${id}`);
  return response.data;
};


export const addCourse = async (courseData) => {
    const formData = new FormData();

    // Append all course fields to FormData
    formData.append('Name', courseData.name);
    formData.append('Description', courseData.description);
    formData.append('Price', courseData.price);
    formData.append('Rating', courseData.rating);
    formData.append('Level', courseData.level);
    formData.append('TotalHours', courseData.totalHours);
    formData.append('Certification', courseData.certification);
    formData.append('InstructorId', courseData.instructorId);
    formData.append('CategoryId', courseData.categoryId);

    if (courseData.imageFile) {
        formData.append('ImageFile', courseData.imageFile);
    }

    // CORRECTED: This now matches your AddContentDto
    if (courseData.contents && courseData.contents.length) {
        courseData.contents.forEach((content, index) => {
            formData.append(`Contents[${index}].Name`, content.name);
            formData.append(`Contents[${index}].LecturesNumber`, content.lecturesNumber);
            formData.append(`Contents[${index}].TimeInMinutes`, content.timeInMinutes);
        });
    }

    const response = await api.post('/Course', formData, {
        headers: {
            'Content-Type': 'multipart/form-data',
        },
    });
    return response.data;
};



export const updateCourse = async (id, courseData) => {
    const formData = new FormData();

    formData.append('Name', courseData.name);
    formData.append('Description', courseData.description);
    formData.append('Price', courseData.price);
    formData.append('Rating', courseData.rating);
    formData.append('Level', courseData.level);
    formData.append('TotalHours', courseData.totalHours);
    formData.append('Certification', courseData.certification);
    formData.append('InstructorId', courseData.instructorId);
    formData.append('CategoryId', courseData.categoryId);

    if (courseData.imageFile) {
        formData.append('ImageFile', courseData.imageFile);
    }
    
    
    if (courseData.contents && courseData.contents.length) {
        courseData.contents.forEach((content, index) => {
            formData.append(`Contents[${index}].Name`, content.name);
            formData.append(`Contents[${index}].LecturesNumber`, content.lecturesNumber);
            formData.append(`Contents[${index}].TimeInMinutes`, content.timeInMinutes);
        });
    }

    const response = await api.put(`/Course/${id}`, formData, {
        headers: {
            'Content-Type': 'multipart/form-data',
        },
    });
    return response.data;
};


export const deleteCourse = async (id) => {
  await api.delete(`/Course/${id}`);
};