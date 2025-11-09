import { useMemo, useState } from 'react'

const defaultProjects = [
  { id: 'project-1', title: 'Project 1', description: 'Description of the project' },
  { id: 'project-2', title: 'Project 2', description: 'Description of the project' },
  { id: 'project-3', title: 'Project 3', description: 'Description of the project' },
]

export function useProjects(initialProjects = defaultProjects) {
  const [projects, setProjects] = useState(initialProjects)
  const [searchTerm, setSearchTerm] = useState('')

  const addProject = ({ title, description }) => {
    const trimmedTitle = title.trim()
    const trimmedDescription = description.trim()

    if (!trimmedTitle || !trimmedDescription) {
      return
    }

    const newProject = {
      id: `project-${Date.now()}`,
      title: trimmedTitle,
      description: trimmedDescription,
    }

    setProjects((prev) => [newProject, ...prev])
  }

  const deleteProject = (id) => {
    setProjects((prev) => prev.filter((project) => project.id !== id))
  }

  const filteredProjects = useMemo(() => {
    if (!searchTerm.trim()) {
      return projects
    }

    const lowerTerm = searchTerm.trim().toLowerCase()

    return projects.filter((project) => {
      return (
        project.title.toLowerCase().includes(lowerTerm) ||
        project.description.toLowerCase().includes(lowerTerm)
      )
    })
  }, [projects, searchTerm])

  return {
    projects,
    searchTerm,
    setSearchTerm,
    filteredProjects,
    addProject,
    deleteProject,
  }
}

