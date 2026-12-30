import projects from '../Utils/Utils'

export default function MainProjects() {
  return (
    <section className="mt-12" id="main-projects">
      <h2 className="mb-6 border-b-2 border-[#777B82] pb-2 text-center text-xl font-bold text-[#F5F5F4]">
        Current Projects
      </h2>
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
          {project.liveUrl && (
            <p className="mt-4 break-all">
              <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="underline hover:text-white">
                {project.liveUrl}
              </a>
            </p>
          )}
        </article>
      ))}
      </div>
    </section>
  )
}