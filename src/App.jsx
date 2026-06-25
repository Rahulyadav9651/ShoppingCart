import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Navbar from './components/Navbar'
import Cart from './pages/Cart'
import { Route, Routes } from 'react-router-dom'
import Home from './pages/Home'

function App() {
  

  return (
    <div >
<div className='bg-slate-900'>  
  <Navbar/>
 </div>

<Routes>
<Route path="/"  element={<Home/>}></Route>
<Route path="/cart"  element={<Cart/>}></Route>



</Routes>

    </div>
  )
}

export default App
