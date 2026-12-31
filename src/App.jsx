import Header from './Header/Header' 
import About from './About/About' 
import Skills from './Skills/Skills' 
import Contact from './Contact/Contact'
import Projects from './Projects/Projects'
import './App.css'
import { Route, Routes } from 'react-router'
import MainProjects from './MainProjects/MainProjects'

function App() {
  return (
    <div className ="flex min-h-screen flex-col min-[467px]:p-[10px] max-[320px]:w-full p-[50px] bg-[#18191B] text-[#D6D8DB]">
      <Header />
      <main className="mt-[50px] w-full">
        {/* Routes */}
        <Routes>
          <Route path="/" element={
            <>
              <div className="flex w-full flex-col gap-6 md:flex-row md:gap-[50px]">
                <About />
                <Skills />
              </div>
              <Projects />
            </>
          } />
          <Route path="/contact" element={<Contact />} />
          <Route path="/projects" element={<MainProjects />} />
        </Routes> 
        {/* End of Routes */}
      </main> {/* End of main content */}

      {/* Footer */}
      <footer className="mt-auto pt-12 text-center text-sm text-[#A1A1AA]">
        &copy; {new Date().getFullYear()} Elijah Williams
      </footer> {/* End of Footer */}
    </div>

      
  )
}

export default App
