




import axios from 'axios';

const api = axios.create({
  baseURL: 'https://localhost:7104/api', 
});






export const fetchCategories = async () => {
  try {
    const response = await api.get('/Category');
    
    return response.data; 

  } catch (error) {
    console.error('Error fetching categories:', error);
    throw error;
  }
};
