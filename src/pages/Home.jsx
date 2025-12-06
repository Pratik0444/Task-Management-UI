import axios from "axios";
import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Home = () => {
    const token = localStorage.getItem("token");
    let [task,setTask] = useState([]);
    let nav = useNavigate();

    function decodeToken(token) {
        if (!token) return null;
        const payload = token.split(".")[1];
        const decoded = JSON.parse(atob(payload));
        return decoded;
    }

    const decoded = decodeToken(token);
    const username = decoded?.sub;    

    let handleClick = () => {
        localStorage.removeItem("token");
        nav("/login");
    }

    useEffect(() => {
        axios.get(`http://localhost:8080/tasks/${username}`, {
            headers: { Authorization: `Bearer ${token}` },
        }).then((res) => {
            setTask(res.data);
        });
    }, []);

    let handleAdd = () => nav("/add");

    let handleDelete = (id) => {
        axios.delete(`http://localhost:8080/tasks/${id}`, {
            headers: { Authorization: `Bearer ${token}` },
        }).then(() => {
            setTask(task.filter(t => t.id !== id));
        });
    }

    let handleUpdate = (t) => {
        nav(`/update`, { state: { uid: t.id, utitle: t.title, udes: t.description, ustatus: t.status } });
    }

    return (
        <div className="min-h-screen bg-gray-100">
            {/* Navbar */}
          <nav className="bg-blue-600 text-white px-6 py-4 shadow-md flex flex-col md:flex-row md:justify-between md:items-center gap-4">
  
  {/* Left: Title */}
  <div className="text-2xl font-bold">Task Manager</div>
  
  {/* Center: Greeting */}
  <div className="text-center">
    <h1 className="text-xl md:text-2xl font-semibold">
      Hello, <span className="text-yellow-300">{username}</span> 👋
    </h1>
  </div>
  
  {/* Right: Logout button */}
  <div className="flex justify-center">
    <button 
      onClick={handleClick} 
      className="bg-red-500 hover:bg-red-600 px-4 py-2 rounded transition duration-200"
    >
      Logout
    </button>
  </div>

</nav>

            <div className="max-w-4xl mx-auto mt-8 p-4">
                {/* Header */}
                <div className="flex justify-between items-center mb-6">
                    <h1 className="text-3xl font-semibold">Tasks</h1>
                    <button 
                        onClick={handleAdd} 
                        className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded"
                    >
                        Add Task
                    </button>
                </div>

                {/* Task List */}
                <div className="grid gap-4">
                    {task.map((t, i) => (
                        <div key={i} className="bg-white p-4 rounded shadow flex justify-between items-start">
                            <div>
                                <h3 className="text-xl font-semibold">{t.title}</h3>
                                <h4 className="text-gray-700">{t.description}</h4>
                                <p className={`mt-2 font-medium ${t.status === 'completed' ? 'text-green-600' : 'text-yellow-600'}`}>
                                    {t.status.charAt(0).toUpperCase() + t.status.slice(1)}
                                </p>
                            </div>
                            <div className="flex flex-col gap-2">
                                <button 
                                    onClick={() => handleUpdate(t)}
                                    className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded"
                                >
                                    Update
                                </button>
                                <button 
                                    onClick={() => handleDelete(t.id)}
                                    className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded"
                                >
                                    Delete
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}

export default Home;
