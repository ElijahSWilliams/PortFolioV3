import { useState } from 'react'

import Header from './Header/Header' 
import About from './About/About' 
import Skills from './Skills/Skills' 
import Projects from './Projects/Projects'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div className ="flex min-h-screen flex-col p-[50px] bg-[#18191B] text-[#D6D8DB]">
      <Header />
      <main className="mt-[50px] w-full">
        <div className="flex w-full">
          <About />
          <Skills />
        </div>
        <Projects />
      </main>
      <footer className="mt-auto pt-12 text-center text-sm text-[#A1A1AA]">
        &copy; {new Date().getFullYear()} Elijah Williams
      </footer>
    </div>

      
  )
}

export default App
