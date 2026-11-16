const LimitSelector = ({ limit, onLimitChange }) => {
  return (
    <div className="controls">
      <label htmlFor="limit">Show</label>
      <select
        value={limit}
        name="limit"
        id="limit"
        onChange={(e) => onLimitChange(Number(e.target.value))}
      >
        <option value="5">5 coins</option>
        <option value="10">10 coins</option>
        <option value="20">20 coins</option>
        <option value="50">50 coins</option>
        <option value="100">100 coins</option>
      </select>
    </div>
  );
};

export default LimitSelector;
