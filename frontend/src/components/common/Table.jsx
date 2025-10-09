import React from 'react';

function Table({ columns, data = [], onSort, sortBy, sortOrder, onEdit, onDelete }) {
  return (
    <table className="table table-striped">
      <thead>
        <tr>
          {columns.map((col) => (
            <th
              key={col.accessor}
              style={{ cursor: "pointer" }}
              onClick={() => onSort(col.accessor)}
            >
              <span>{col.header}</span>
              {sortBy === col.accessor && (
                <span>{sortOrder === "asc" ? " ▲" : " ▼"}</span>
              )}
            </th>
          ))}
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
        {data.length > 0 ? (
          data.map((row) => (
            <tr key={row.id}>
              {columns.map((col) => (
                <td key={col.accessor}>{row[col.accessor]}</td>
              ))}
              <td>
                <button
                  className="btn btn-sm btn-primary me-2"
                  onClick={() => onEdit && onEdit(row)}
                >
                  Edit
                </button>
                <button
                  className="btn btn-sm btn-danger"
                  onClick={() => onDelete && onDelete(row.id)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))
        ) : (
          <tr>
            <td colSpan={columns.length + 1} className="text-center">
              No data found
            </td>
          </tr>
        )}
      </tbody>
    </table>
  );
}

export default React.memo(Table);
