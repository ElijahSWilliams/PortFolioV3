import aboutImage from "../assets/Elijah.jpeg"
import githubLogo from "../assets/GithubLogo.webp"
import linkedinLogo from "../assets/LinkedinLogo.webp"
import XLogo from "../assets/XLogo.png"
export default function About() {
  return (
    <section className="mx-0 w-[600px] rounded-lg bg-white p-8 shadow-md hover:shadow-lg motion-safe:transition motion-safe:duration-200 motion-safe:hover:-translate-y-1 sm:p-[50px] flex-1" id="about">
      <h2 className="mb-6 text-center font-bold text-xl border-b-2 pb-2">Get to Know Me</h2>
      <div className="flex w-full flex-col items-center gap-8 text-center">
        <img src={aboutImage} alt="Elijah" className="block h-[280px] w-[280px] rounded-2xl object-cover mt-18 mb-18" />
        <div className="w-full">
          <p className="text-[16px] mb-[100px]">I am a full-stack developer with a passion for creating dynamic and responsive web applications. I have two years of experience building projects using modern web technologies and frameworks.</p>
          <div className="mt-8">Find me on:
            <a href="https://github.com/ElijahSWilliams" target="_blank" rel="noopener noreferrer" className="mx-2 text-black-500 hover:underline"><img src={githubLogo} alt="GitHub" className="inline h-[20px] w-[20px]" /></a>
            <a href="https://www.linkedin.com/" target="_blank" rel="noopener noreferrer" className="mx-2 text-blue-500 hover:underline"><img src={linkedinLogo} alt="LinkedIn" className="inline h-[20px] w-[20px]" /></a>
            <a href="https://x.com/EliCodes16" target="_blank" rel="noopener noreferrer" className="mx-2 text-blue-500 hover:underline"><img src={XLogo} alt="X" className="inline h-[20px] w-[20px]" /></a>
          </div>
        </div>
      </div>
    </section>
  )
}