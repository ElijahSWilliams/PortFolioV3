import aboutImage from "../assets/Elijah.jpeg"
import githubLogo from "../assets/GithubLogo.webp"
import linkedinLogo from "../assets/LinkedinLogo.webp"
import XLogo from "../assets/XLogo.png"
export default function About() {
  return (
    <section className= "bg-white p-8 rounded-lg shadow-md w-[650px] ml-[20px]  mt-[150px] p-[50px]" id="about">
      <h2 className= "text-center  font-bold mb-4">Get to Know Me</h2>
      {/* Image Here */}
      <img src={aboutImage} alt="Elijah" className="block w-[150px] h-[150px] object-cover rounded-full mx-auto mb-[50px]" />
      <p className= "text-[16px] text-center">I am a full-stack developer with a passion for creating dynamic and responsive web applications. I have two years of experience building projects using modern web technologies and frameworks.</p>
      <div className="mt-[50px] text-center"> Find Me on: 
        <a href="https://github.com/ElijahSWilliams" className="text-black-500 hover:underline mx-2"><img src={githubLogo} alt="GitHub" className="inline w-[20px] h-[20px]" /></a>
        <a href="https://www.linkedin.com/" className="text-blue-500 hover:underline mx-2"><img src={linkedinLogo} alt="LinkedIn" className="inline w-[20px] h-[20px]" /></a>
        <a href="https://x.com/EliCodes16" className="text-blue-500 hover:underline mx-2"><img src={XLogo} alt="X" className="inline w-[20px] h-[20px]" /></a>
      </div>
    </section>
  )
}