const FilterInput = ({ filter, onFilterChange }) => {
  return (
    <div className="filter">
      <input
        id="coin-filter"
        type="text"
        value={filter}
        placeholder="Search by name or symbol..."
        aria-label="Search coins by name or symbol"
        onChange={(e) => onFilterChange(e.target.value)}
      />
    </div>
  );
};

export default FilterInput;
