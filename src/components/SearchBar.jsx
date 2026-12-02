function SearchBar({ search, onSearchChange }) {
    return (
        <input
            className="search-input"
            type="text"
            placeholder="Ieškoti pagal vardą"
            value={search}
            onChange={event => onSearchChange(event.target.value)}
        />
    );
}
export default SearchBar;