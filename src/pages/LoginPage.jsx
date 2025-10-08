import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom'; 
import { FaArrowRight } from 'react-icons/fa';
import loginBgImage from '../assets/login.jpg'; 
import { login } from '../services/authService'; 
import { jwtDecode } from 'jwt-decode'; 


function LoginPage() {
  
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate(); 

  

  const handleSignIn = async (e) => {
    e.preventDefault();
    setError('');

    try {
        const data = await login(email, password);

        if (data.token) {
            const decodedToken = jwtDecode(data.token);
                        console.log('Decoded Token:', decodedToken);

const userRole = decodedToken.role;
            if (userRole && userRole.includes('Admin')) {
                localStorage.setItem('authToken', data.token);
                navigate('/dashboard');
            } else {
                setError('You do not have permission to access this dashboard.');
            }
        } else {
            setError('Login failed: No token received.');
        }
    } catch (err) {
        console.error('Login error:', err);
        setError('Login failed. Please check your credentials.');
    }
};

  return (
    <div className="flex min-h-screen">
      <div className="flex flex-col justify-center items-center w-full md:w-1/2 bg-white p-8">
        <div className="w-full max-w-md">
          <h1 className="text-3xl font-bold text-gray-800 mb-4">
            Sign in to your account
          </h1>
          
          <form className="mt-8" onSubmit={handleSignIn}>
            <div className="mb-4">
              <label htmlFor="email" className="block text-gray-700 text-sm font-bold mb-2">
                Email
              </label>
              <input 
                type="email" 
                id="email" 
                placeholder="Username or Email ID" 
                className="w-full px-4 py-3 border rounded-lg bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={email} 
                onChange={(e) => setEmail(e.target.value)} 
                required
              />
            </div>
            
            <div className="mb-6">
              <label htmlFor="password" className="block text-gray-700 text-sm font-bold mb-2">
                Password
              </label>
              <input 
                type="password" 
                id="password" 
                placeholder="Enter Password"
                className="w-full px-4 py-3 border rounded-lg bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={password} 
                onChange={(e) => setPassword(e.target.value)} 
                required
              />
            </div>

            {error && <p className="text-red-500 text-sm mb-4">{error}</p>}
            
            <button 
              type="submit"
              className="w-full flex justify-center items-center bg-gray-900 text-white font-bold py-3 px-4 rounded-lg hover:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-gray-900 focus:ring-opacity-50"
            >
              Sign In
              <FaArrowRight className="ml-2" />
            </button>
          </form>

        </div>
      </div>

      <div 
        className="hidden md:block w-1/2 bg-cover bg-center" 
        style={{ backgroundImage: `url(${loginBgImage})` }}
      >
      </div>
    </div>
  );
}

export default LoginPage;