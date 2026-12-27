const projects = [
  {
    name: "JobTracker",
    description: "A web application to track job applications and their statuses. (In Progress)",
    technologies: ["React", "ExpressJS", "Vite"],
    liveUrl: "https://elijahswilliams.github.io/jobTracker/",
    githubUrl: "https://github.com/ElijahSWilliams/PortFolioV3"
  }, 

  {
    name: "AWCleaning",
    description: "A web application for a cleaning service business. (In Progress)",
    technologies: ["React", "ExpressJS", "NodeJS", "GroqApi","Vite"],
    liveUrl: "https://elijahswilliams.github.io/awcleaning/",
    githubUrl: "https://github.com/ElijahSWilliams/PortFolioV3"
  }, 
  {
    name: "Es Support ",
    description: "A web application to help parents address educational support needs. (In Progress)",
    technologies: ["React", "ExpressJS", "Vite"],
    liveUrl: "",
    githubUrl: "https://github.com/ElijahSWilliams/ESSITE"
  }
]

export default function Projects() {
  return (
    <section className="mt-12" id="projects">
      <h2 className="mb-6 border-b-2 border-[#777B82] pb-2 text-center text-xl font-bold text-[#F5F5F4]">
        Featured Projects
      </h2>
      {projects.length === 0 ? (
        <p className="text-center">Projects coming soon.</p>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <article key={project.name} className="rounded-lg border border-white/10 bg-[#303237] p-6 shadow-md shadow-black/30 hover:shadow-lg motion-safe:transition motion-safe:duration-200 motion-safe:hover:-translate-y-1">
              <h3 className="text-lg font-bold text-[#F5F5F4]">{project.name}</h3>
              <p className="mt-3">{project.description}</p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {project.technologies.map((technology) => (
                  <li key={technology} className="rounded-full bg-[#45484F] px-3 py-1 text-sm text-[#F5F5F4]">
                    {technology}
                  </li>
                ))}
              </ul>
              <div className="mt-4 flex gap-4">
                {project.liveUrl && (
                  <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="underline hover:text-white">
                    Live site
                  </a>
                )}
                {project.githubUrl && (
                  <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="underline hover:text-white">
                    GitHub
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  )
}
