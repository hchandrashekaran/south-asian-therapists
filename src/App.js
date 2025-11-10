import logo from './logo.svg';
import './App.css';
import React from 'react'
import { BrowserRouter as Router , Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './components/Home';
import FindTherapist from './components/FindTherapist';
import JoinAsTherapist from './components/JoinAsTherapist.js';
import Login from './components/Login.js';
import FAQ from './components/FAQ.js';
import Workbooks from './components/Workbooks.js';

function App() {
  return (
    <Router>
      <Navbar></Navbar>
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/find-a-therapist' element={<FindTherapist/>}/>
        <Route path='/join-as-therapist' element={<JoinAsTherapist/>}/>
        <Route path='/login' element={<Login/>}/>
        <Route path='/faq' element={<FAQ/>}/>
        <Route path='/workbooks' element={<Workbooks/>}/>
      </Routes>
    </Router>
   
  );
}

export default App;
