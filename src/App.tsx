import { useEffect, useMemo, useState } from 'react'
import { Routes, Route } from 'react-router-dom'
import './App.css'
import NavScroll from './components/nav/navbar'
import Home from './pages/home/home'
import Projects from './pages/projects/projects'

function App() {
  const prefersDark = useMemo(() => {
    if (typeof window === 'undefined') return false
    return window.matchMedia('(prefers-color-scheme: dark)').matches
  }, [])

  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    if (typeof window === 'undefined') return 'light'
    const saved = window.localStorage.getItem('theme')
    if (saved === 'light' || saved === 'dark') return saved
    return prefersDark ? 'dark' : 'light'
  })

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    document.documentElement.setAttribute('data-bs-theme', theme)
    window.localStorage.setItem('theme', theme)
  }, [theme])

  const toggleTheme = () => {
    setTheme((current) => (current === 'dark' ? 'light' : 'dark'))
  }

  return (
    <>
      <NavScroll theme={theme} onToggleTheme={toggleTheme} />
      <div className='ml-20 mr-20 mt-10'>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/projects" element={<Projects />} />
        </Routes>
      </div>
      
    </>
  )
}

export default App
