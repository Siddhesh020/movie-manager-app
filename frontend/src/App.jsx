import React from 'react'
import 'bootstrap/dist/css/bootstrap.min.css'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Navbar from './components/Navbar'
import Home from './components/Home'
import AddMovie from './components/AddMovie'
import EditMovie from './components/EditMovie'
import ShowMovie from './components/ShowMovie'

const App = () => {
  return (
    <>
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/add" element={<AddMovie/>} />
          <Route path="/edit/:id" element={<EditMovie />} />
          <Route path="/movie/:id" element={<ShowMovie />} />
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
