import api from '../api/api'; 


export const addInstructor = async (instructorData) => {
  const formData = new FormData();

  
  formData.append('Name', instructorData.name);
  formData.append('Description', instructorData.description);
  formData.append('JobTitle', instructorData.jobTitle);
  formData.append('Rating', instructorData.rating);
  formData.append('Image', instructorData.image); 

  try {
    const response = await api.post('/Instructor', formData);
    return response.data;
  } catch (error) {
    console.error('Error adding instructor:', error);
    throw error;
  }
};


export const updateInstructor = async (id, instructorData) => {
  try {
  
    const response = await api.put(`/Instructor/${id}`, instructorData);
    return response.data;
  } catch (error) {
    console.error(`Error updating instructor with ID ${id}:`, error);
    throw error;
  }
};


export const fetchInstructors = async (params = {}) => {
  const { page = 1, pageSize = 10, searchTerm } = params;

  const queryParams = {
    pageNumber: page,
    pageSize: pageSize,
  };

  if (searchTerm) {
    queryParams.searchTerm = searchTerm;
  }

  try {
    const response = await api.get('/Instructor', { params: queryParams });
    return response.data;
  } catch (error) {
    console.error('Error fetching instructors:', error);
    throw error;
  }
};



export const deleteInstructor = async (id) => {
  try {
    await api.delete(`/Instructor/${id}`);                          } catch (error) {
    console.error(`Error deleting instructor with ID ${id}:`, error);
    throw error;
  } } 