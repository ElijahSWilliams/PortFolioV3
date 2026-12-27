export default function Skills() {
  const categories = [
    { name: "Core", technologies: ["MongoDB", "ExpressJS", "React", "NodeJS", "JavaScript"] },
    { name: "Frontend", technologies: ["HTML5", "CSS", "TailwindCSS", "React Router", "Responsive Design"] },
    { name: "Tools", technologies: ["Git", "GitHub", "Vite"] },
    { name: "Practices", technologies: ["Agile", "Code Reviews"] },
    { name: "Other", technologies: ["Figma", "AI Integration"] }
  ]

  return (
    <section className="mx-0 w-[600px] rounded-lg bg-white p-8 shadow-md hover:shadow-lg motion-safe:transition motion-safe:duration-200 motion-safe:hover:-translate-y-1 sm:p-[50px] flex-1 ml-[50px]" id="skills">
      <h2 className="mb-6 text-center font-bold text-xl border-b-2 pb-2">My Skills</h2>
      <div className="flex w-full flex-col items-center gap-8 text-center">
        <p className="text-[16px]">I have experience with a variety of web technologies and frameworks including:</p>
        {categories.map((category) => (
          <div key={category.name}>
            <h3 className="mb-3 font-bold">{category.name}</h3>
            <ul className="flex flex-wrap justify-center gap-2">
              {category.technologies.map((tech) => (
                <li key={tech} className="rounded-full bg-gray-200 px-4 py-2 text-gray-800 hover:bg-gray-400 hover:text-black">
                  {tech}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}