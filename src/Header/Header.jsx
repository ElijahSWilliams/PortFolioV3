export default function Header() {
  return (
    <header className="flex justify-center px-4 pt-4">
      <nav
        aria-label="Main navigation"
        className="flex max-w-full items-center gap-2 rounded-full border border-slate-200 bg-white px-3 py-2 shadow-lg shadow-slate-900/10 sm:gap-4 sm:px-4"
      >
     <h1 className="pl-2 text-base font-bold text-slate-900 font-[cursive]">Elijah</h1>
        <ul className="flex items-center gap-1 text-sm font-medium text-slate-600">
          <li><a className=" rounded-full px-3 py-2 hover:bg-slate-100 hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-600" href="#home">Home</a></li>
          <li><a className="rounded-full px-3 py-2 hover:bg-slate-100 hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-600" href="#about">About</a></li>
          <li><a className="rounded-full px-3 py-2 hover:bg-slate-100 hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-600" href="#contact">Contact</a></li>
          <li><a className="rounded-full px-3 py-2 hover:bg-slate-100 hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-600" href="#projects">Projects</a></li>
          <li><a className="rounded-full px-3 py-2 hover:bg-slate-100 hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-600" href="">Resume</a></li>
        </ul>
      </nav>
    </header>
  )
}
