import axios from 'axios'
import React, { useEffect, useState } from 'react'
import toast, { Toaster } from 'react-hot-toast';
import { useNavigate } from 'react-router-dom'

const Register = () => {
  let [user, setUser] = useState({ username:"", password:"", email:"" })
  let [register, setRegister] = useState(false)
  let nav = useNavigate();

  let handleSubmit = (e) => {
    e.preventDefault()
    setRegister(true)
  }

  useEffect(() => {
    if(!register) return
    axios.post("http://localhost:8080/user/register", user)
      .then(res => {
        toast.success(res.data)
        setRegister(false)
        nav("/login")
      })
      .catch(err => {
        toast.error("Registration failed")
        setRegister(false)
      });
  }, [register])

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <Toaster position="top-right" reverseOrder={false} />

      <form 
        onSubmit={handleSubmit} 
        className="bg-white p-8 rounded-lg shadow-md w-full max-w-md flex flex-col gap-4"
      >
        <h1 className="text-2xl font-bold text-gray-800 text-center mb-4">
          Register
        </h1>

        <input 
          onChange={(e) => setUser({...user, email:e.target.value})} 
          placeholder='Email'  
          type="email" 
          className="border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
        />
        <input 
          onChange={(e) => setUser({...user, username:e.target.value})} 
          placeholder='Username'  
          type="text" 
          className="border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
        />
        <input 
          onChange={(e) => setUser({...user, password:e.target.value})} 
          placeholder='Password'  
          type="password"  
          className="border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
        />

        <button 
          type='submit' 
          className="bg-blue-500 hover:bg-blue-600 text-white font-semibold py-2 rounded transition duration-200"
        >
          Submit
        </button>

        <div className='text-center mt-2'>
          <a className='text-blue-500 font-semibold hover:underline' href="/login">
            Already have an Account?
          </a>
        </div>
      </form>
    </div>
  )
}

export default Register
