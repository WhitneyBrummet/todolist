import React, { useEffect, useState } from 'react';
import axios from 'axios';
import './App.css';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from "./pages/Home"
import Login from "./pages/Login"
import Register from "./pages/Register"
import ToDoLists from './pages/ToDoLists';

function App() {
  const [message, setMessage] = useState('');
  useEffect(() => {
   axios.get('http://localhost:5000/')
   .then((response: any) => setMessage(response.data))
   .catch((error: any) => console.log(error));
   }, []);
  return (
      <BrowserRouter>
          <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route path="/todolists" element={<ToDoLists />} />
          </Routes>
      </BrowserRouter>
  );
}

export default App;
