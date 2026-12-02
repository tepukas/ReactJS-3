function SearchBar({ search, onSearchChange }) {
    return (
        <div className="search-bar">
            <input
                className="search-input"
                type="text"
                placeholder="Ieškoti pagal vardą"
                value={search}
                onChange={event => onSearchChange(event.target.value)}
            />
            <button onClick={() => onSearchChange('')}>
                Valyti paiešką
            </button>
        </div>
    );
}
export default SearchBar;