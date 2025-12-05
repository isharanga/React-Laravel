import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { Route, Routes } from 'react-router-dom'
import StudentList from './pages/StudentList'
import AddStudent from './pages/AddStudent'
import EditStudent from './pages/EditStudent'


function App() {

  return (
    <Routes>
      <Route path="/" element={<StudentList/>}/>
      <Route path="/add" element={<AddStudent/>}/>
      <Route path="/edit/:id" element={<EditStudent/>}/>
    </Routes>
  );
}

export default App
