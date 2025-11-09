import { useState } from 'react'

function AddProjectForm({ onAdd }) {
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')

  const handleSubmit = (event) => {
    event.preventDefault()
    if (!title.trim() || !description.trim()) {
      return
    }
    onAdd({ title, description })
    setTitle('')
    setDescription('')
  }

  return (
    <section className="panel">
      <h2>Add Project</h2>
      <form className="add-project-form" onSubmit={handleSubmit}>
        <label htmlFor="project-title">Title</label>
        <input
          id="project-title"
          name="title"
          type="text"
          placeholder="Enter project title"
          value={title}
          onChange={(event) => setTitle(event.target.value)}
        />

        <label htmlFor="project-description">Description</label>
        <textarea
          id="project-description"
          name="description"
          placeholder="Enter project description"
          rows={4}
          value={description}
          onChange={(event) => setDescription(event.target.value)}
        />

        <div className="form-actions">
          <button type="submit">Add</button>
        </div>
      </form>
    </section>
  )
}

export default AddProjectForm

