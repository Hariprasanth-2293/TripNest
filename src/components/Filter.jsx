function Filter({ category, setCategory, maxPrice, setMaxPrice }) {
  return (
    <div className="filter-bar">
      <div className="filter-group">
        <label className="filter-label" htmlFor="category">
          Category
        </label>
        <select
          id="category"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          <option value="all">All</option>
          <option value="travel">Travel</option>
          <option value="stay">Stay</option>
        </select>
      </div>

      <div className="filter-group">
        <label className="filter-label" htmlFor="maxPrice">
          Max budget (₹)
        </label>
        <input
          id="maxPrice"
          type="number"
          placeholder="e.g. 3000"
          value={maxPrice}
          onChange={(e) => setMaxPrice(e.target.value)}
        />
      </div>
    </div>
  );
}

export default Filter;