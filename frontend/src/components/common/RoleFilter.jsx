import React, { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { fetchRoles } from "../../context/roleSlice";

const RoleFilter = ({ value, onChange }) => {
  const dispatch = useDispatch();
  const { list: roles, loading } = useSelector((state) => state.role);

  useEffect(() => {
    // console.error("------------",roles.length);
    if (roles.length === 0) {
      dispatch(fetchRoles());
    }
  }, [dispatch, roles.length]);

  return (
    <select
      className="form-select w-auto"
      value={value}
      onChange={onChange}
      disabled={loading}
    >
      <option value="">All Roles</option>
      {roles.map((role) => (
        <option key={role.id} value={role.id}>
          {role.name}
        </option>
      ))}
    </select>
  );
};

export default RoleFilter;
