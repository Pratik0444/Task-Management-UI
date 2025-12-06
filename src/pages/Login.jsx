import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import toast, { Toaster } from 'react-hot-toast'; 


const Login = () => {
  let [user, setUser] = useState({ username: "", password: "" });
  let [login, setLogin] = useState(false);
  let nav = useNavigate();

  let handleSubmit = (e) => {
    e.preventDefault();
    setLogin(true);
  };

  useEffect(() => {
    if (!login) return;

    axios.post("http://localhost:8080/user/login", user)
      .then((res) => {
        localStorage.setItem("token", res.data);
        nav("/home");
      })
      .catch((err) => {
         toast.error("Invalid Username or Password");
        setLogin(false);
      });
  }, [login]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
     <Toaster position="top-right" reverseOrder={false} />
      <form 
        onSubmit={handleSubmit} 
        className="bg-white p-8 rounded-lg shadow-md w-full max-w-md flex flex-col gap-4"
      >
        <h1 className="text-2xl font-bold text-gray-800 text-center mb-4">
          Login
        </h1>

        <input 
          onChange={(e) => setUser({ ...user, username: e.target.value })} 
          type="text" 
          placeholder="Username"  
          className="border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />

        <input 
          onChange={(e) => setUser({ ...user, password: e.target.value })} 
          type="password" 
          placeholder="Password" 
          className="border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />

        <button 
          className="bg-blue-500 hover:bg-blue-600 text-white font-semibold py-2 rounded transition duration-200"
        >
          Login
        </button>

        <div className="text-center mt-2">
          <a href="/" className="text-blue-500 font-semibold hover:underline">
            Create an Account?
          </a>
        </div>
      </form>
    </div>
  );
};

export default Login;
