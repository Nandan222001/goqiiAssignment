import React from "react";

const FilterSearch = ({ value, onChange }) => {
  return (
    <div className="mb-3 d-flex justify-content-end">
      <input
        type="text"
        className="form-control w-auto"
        placeholder="Search..."
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    </div>
  );
};

export default FilterSearch;
