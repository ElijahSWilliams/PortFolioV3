import { useState } from 'react'

import Header from './Header/Header' 
import About from './About/About' 
import Skills from './Skills/Skills' 
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div className ="p-[50px] bg-[#18191B] text-[#D6D8DB] min-h-screen">
      <Header />
      <main className="mt-[150px] flex w-full">
        <About />
        <Skills />
      </main>
    </div>

      
  )
}

export default App
