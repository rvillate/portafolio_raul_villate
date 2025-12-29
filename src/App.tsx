import { Routes, Route } from 'react-router-dom'
import './App.css'
import NavScroll from './components/nav/navbar'
import Home from './pages/home/home'
import Projects from './pages/projects/projects'

function App() {
  return (
    <>
      <NavScroll />
      <div className='ml-20 mt-10'>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/projects" element={<Projects />} />
        </Routes>
      </div>
      
    </>
  )
}

export default App
