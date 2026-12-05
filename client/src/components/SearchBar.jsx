import './SearchBar.css';

const SearchBar = ({ searchTerm, onSearchChange, onClear }) => {
  return (
    <div className="search-bar">
      <input
        type="text"
        className="search-input"
        value={searchTerm}
        onChange={(e) => onSearchChange(e.target.value)}
        placeholder="Search posts by title or body..."
        aria-label="Search posts"
      />
      {searchTerm && (
        <button
          type="button"
          className="clear-search-button"
          onClick={onClear}
          aria-label="Clear search"
        >
          Clear
        </button>
      )}
    </div>
  );
};

export default SearchBar;