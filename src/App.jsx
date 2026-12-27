import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import Header from './Header/Header' 
import About from './About/About' 
import Skills from './Skills/Skills' 
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div className ="p-[50px] bg-slate-200 h-screen">
      <Header />
      <main className="mt-[150px] flex w-full">
        <About />
        <Skills />
      </main>
    </div>

      
  )
}

export default App
