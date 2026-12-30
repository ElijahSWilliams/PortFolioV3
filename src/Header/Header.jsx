import { Link } from 'react-router'

export default function Header() {
  return (
    <header className="flex justify-center px-4 pt-4">
      <nav
        aria-label="Main navigation"
        className="flex max-w-full items-center gap-2 rounded-full border border-white/10 bg-[#303237] px-3 py-2 shadow-lg shadow-black/30 sm:gap-4 sm:px-4"
      >
     <h1 className="pl-2 text-base font-bold text-[#F5F5F4] font-[cursive]">Elijah</h1>
        <ul className="flex items-center gap-1 text-sm font-medium text-[#D6D8DB]">
{/*           <li><a className=" rounded-full px-3 py-2 hover:bg-[#45484F] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white" href="#home">Home</a></li>
          <li><a className="rounded-full px-3 py-2 hover:bg-[#45484F] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white" href="#about">About</a></li> */}
          <li><Link className="rounded-full px-3 py-2 hover:bg-[#45484F] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white" to="/">Home</Link></li>
          <li><Link className="rounded-full px-3 py-2 hover:bg-[#45484F] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white" to="/contact">Contact</Link></li>
          <li><Link className="rounded-full px-3 py-2 hover:bg-[#45484F] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white" to="/projects">Projects</Link></li>
          <li><a className="rounded-full px-3 py-2 hover:bg-[#45484F] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white" href="public/Elijah Williams Resume (Dec-2nd-26).pdf" download>Resume</a></li>
        </ul>
      </nav>
    </header>
  )
}
