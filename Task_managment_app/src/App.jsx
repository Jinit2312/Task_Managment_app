import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Sidebar from "./sidebar.jsx"
import Main_content from "./main_content.jsx"

function App() {
  return (
    <div className='app-layout'>
    <Sidebar/>
    <Main_content/>
    </div>
    
  )
}

export default App
