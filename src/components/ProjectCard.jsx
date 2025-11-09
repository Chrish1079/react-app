function ProjectCard({ project, onDelete }) {
  return (
    <article className="project-card">
      <button
        type="button"
        className="delete-button"
        aria-label={`Delete ${project.title}`}
        onClick={() => onDelete(project.id)}
      >
        X
      </button>
      <div className="project-card-content">
        <h3>{project.title}</h3>
        <p>{project.description}</p>
      </div>
    </article>
  )
}

export default ProjectCard

