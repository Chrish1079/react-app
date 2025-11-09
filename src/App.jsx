import AddProjectForm from './components/AddProjectForm.jsx'
import Header from './components/Header.jsx'
import ProjectList from './components/ProjectList.jsx'
import SearchBar from './components/SearchBar.jsx'
import { useProjects } from './hooks/useProjects.js'
import './styles/App.css'

function App() {
  const { filteredProjects, searchTerm, setSearchTerm, addProject, deleteProject } =
    useProjects()

  return (
    <div className="app-container">
      <Header />
      <main>
        <AddProjectForm onAdd={addProject} />
        <SearchBar value={searchTerm} onChange={setSearchTerm} />
        <ProjectList projects={filteredProjects} onDelete={deleteProject} />
      </main>
    </div>
  )
}

export default App
