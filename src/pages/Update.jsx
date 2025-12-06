import axios from "axios";
import React, { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

const Update = () => {
  let nav = useNavigate();
  let token = localStorage.getItem("token");

  let [title, setTitle] = useState("");
  let [des, setDes] = useState("");
  let [status, setStatus] = useState("");
  const location = useLocation();
  const { uid, utitle, udes, ustatus } = location.state;

  useEffect(() => {
    if (location.state) {
      setTitle(utitle);
      setDes(udes);
      setStatus(ustatus);
    }
  }, []);

  let handleSubmit = (e) => {
    e.preventDefault();
    let uid = location.state.uid;

    axios
      .put(
        `http://localhost:8080/tasks/${uid}`,
        {
          title: title,
          description: des,
          status: status,
        },
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      )
      .then(() => {
        nav("/home");
      });
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <form 
        className="bg-white p-8 rounded-lg shadow-md w-full max-w-md flex flex-col gap-4"
      >
        <h1 className="text-2xl font-bold text-gray-800 text-center">Update Task</h1>

        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          type="text"
          placeholder="Title"
          className="border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />

        <input
          value={des}
          onChange={(e) => setDes(e.target.value)}
          type="text"
          placeholder="Description"
          className="border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />

        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          className="border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value="">Select Status</option>
          <option value="completed">Completed</option>
          <option value="pending">Pending</option>
        </select>

        <button
          onClick={handleSubmit}
          className="bg-blue-500 hover:bg-blue-600 text-white font-semibold py-2 rounded transition duration-200"
        >
          Update
        </button>
      </form>
    </div>
  );
};

export default Update;
