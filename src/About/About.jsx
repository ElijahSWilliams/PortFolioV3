import aboutImage from "../assets/Elijah.jpeg"
import githubLogo from "../assets/GithubLogo.webp"
import linkedinLogo from "../assets/LinkedinLogo.webp"
import XLogo from "../assets/XLogo.png"
export default function About() {
  return (
    <section className="mx-0 w-full min-w-0 rounded-lg border border-white/10 bg-[#303237] p-8 shadow-md shadow-black/30 hover:shadow-lg motion-safe:transition motion-safe:duration-200 motion-safe:hover:-translate-y-1 sm:p-[50px] md:flex-1" id="about">
      <h2 className="mb-6 text-center font-bold text-xl text-[#F5F5F4] border-b-2 border-[#777B82] pb-2">Get to Know Me</h2>
      <div className="flex w-full flex-col items-center  text-center">
        <img src={aboutImage} alt="Elijah" className="block aspect-square h-auto w-[280px] max-w-full rounded-2xl object-cover mt-18 mb-10" />
        <div className="w-full">
          <p className="text-[16px] mb-8">I am a full-stack developer with a passion for creating dynamic and responsive web applications. I have two years of experience building projects using modern web technologies and frameworks.</p>
          <div className="mt-8">Find me on:
            <a href="https://github.com/ElijahSWilliams" target="_blank" rel="noopener noreferrer" className="mx-2 hover:underline"><img src={githubLogo} alt="GitHub" className="inline h-[40px] w-[40px] rounded-lg bg-white p-1" /></a>
            <a href="https://www.linkedin.com/" target="_blank" rel="noopener noreferrer" className="mx-2 hover:underline"><img src={linkedinLogo} alt="LinkedIn" className="inline h-[40px] w-[40px] rounded-lg bg-white p-1" /></a>
            <a href="https://x.com/EliCodes16" target="_blank" rel="noopener noreferrer" className="mx-2 hover:underline"><img src={XLogo} alt="X" className="inline h-[40px] w-[40px] rounded-lg bg-white p-1" /></a>
          </div>
        </div>
      </div>
    </section>
  )
}