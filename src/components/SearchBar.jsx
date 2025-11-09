function SearchBar({ value, onChange }) {
  return (
    <div className="panel search-panel">
      <input
        type="search"
        placeholder="Search Projects"
        value={value}
        onChange={(event) => onChange(event.target.value)}
      />
    </div>
  )
}

export default SearchBar

