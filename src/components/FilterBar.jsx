const FilterBar = ({ category, setCategory }) => {

  return (
    <div className="filter-bar">

      <button onClick={() => setCategory("All")}>All</button>

      <button onClick={() => setCategory("electronics")}>
        Electronics
      </button>

      <button onClick={() => setCategory("men's clothing")}>
        Clothing
      </button>

      <button onClick={() => setCategory("jewelery")}>
        Accessories
      </button>

    </div>
  );
};

export default FilterBar;