import projects from '../Utils/Utils'

export default function MainProjects() {
  return (
    <div>
        {projects.map((project) => (
          <div key={project.name}>
            <h3>{project.name}</h3>
            <p>{project.description}</p>
          </div>
        ))}
    </div>
  )
}