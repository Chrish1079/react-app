import ProjectCard from './ProjectCard.jsx'

function ProjectList({ projects, onDelete }) {
  return (
    <section className="panel project-list-panel">
      {projects.length === 0 ? (
        <p className="empty-state">No projects found. Try adding one above.</p>
      ) : (
        <ul className="project-list">
          {projects.map((project) => (
            <li key={project.id}>
              <ProjectCard project={project} onDelete={onDelete} />
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}

export default ProjectList

