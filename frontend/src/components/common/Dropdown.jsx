const Dropdown = ({ label, options = [], onSelectionChange, className = '' }) => {
  const handleChange = (e) => {
    const value = e.target.value;
    onSelectionChange([value]);
  };

  return (
    <div className={`w-100 ${className}`}>
      {label && <label className="form-label">{label}</label>}
      <select className="form-select" onChange={handleChange} defaultValue="">
        <option value="">
          Select {label || 'All'}
        </option>
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
    </div>
  );
};

export default Dropdown;
