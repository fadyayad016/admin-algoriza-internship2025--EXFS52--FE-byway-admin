import api from '../api/api'; 



export const getInstructorsCount = async () => {
  try {
    const response = await api.get('/Instructor/count');
    return response.data;
  } catch (error) {
    console.error('Error fetching instructor count:', error);
    throw error;
  } 
};



export const getCategoriesCount = async () => {
  try {
    const response = await api.get('/Category/count');
    return response.data;
  } catch (error) {
    console.error('Error fetching category count:', error);
    throw error;
  }
};

export const getCoursesCount = async () => {
  try {
    const response = await api.get('/Course/count');
    return response.data;
  } catch (error) {
    console.error('Error fetching course count:', error);
    throw error;
  }
};
