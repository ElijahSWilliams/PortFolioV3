import aboutImage from "../assets/Elijah.jpeg"
export default function About() {
  return (
    <section className= "bg-white p-8 rounded-lg shadow-md w-[650px] ml-[70px] mt-[150px] p-[50px]" id="about">
      <h2 className= "text-center  font-bold mb-4">Get to Know Me</h2>
      {/* Image Here */}
      <img src={aboutImage} alt="Elijah" className="block w-[150px] h-[150px] object-cover rounded-full mx-auto mb-[50px]" />
      <p className= "text-[16px] text-center">I am a full-stack developer with a passion for creating dynamic and responsive web applications. I have two years of experience building projects using modern web technologies and frameworks.</p>
    </section>
  )
}