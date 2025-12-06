import { BrowserRouter, Routes, Route } from "react-router-dom";
import './App.css'
import Register from './pages/Register'
import Login from "./pages/Login";
import Home from "./pages/Home";
import Add from "./pages/Add";
import Update from "./pages/Update";

function App() {

  return (
   <BrowserRouter>
    <Routes>
      <Route path="/" element={<Register/>} />
       <Route path="/login" element={<Login/>} />
         <Route path="/home" element={<Home/>} />
         <Route path="/add" element={<Add/>} />
          <Route path="/update" element={<Update />} /> {/* ✅ Important */}
      </Routes>
   </BrowserRouter>
  )
}

export default App
