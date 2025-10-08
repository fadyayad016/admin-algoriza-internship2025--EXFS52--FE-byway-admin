import axios from 'axios';

const API_URL = 'https://localhost:7104/api'; 

export const login = async (email, password) => {
    try {
        const response = await axios.post(`${API_URL}/Account/login`, {
            email,
            password,
        });
        return response.data; 
    } catch (error) {
      
        console.error("Login API error:", error.response?.data || error.message);
        throw error;
    }
};
export const logout = () => {
    localStorage.removeItem('authToken');
};
