// src/components/common/Table.jsx
import React from "react";

function Table({ columns, data = [] }) {
  return (
    <table className="table table-striped">
      <thead>
        <tr>
          {columns.map((col) => (
            <th key={col.accessor}>{col.header}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {data.length > 0 ? (
          data.map((row) => (
            <tr key={row.id}>
              {columns.map((col) => (
                <td key={col.accessor}>{row[col.accessor]}</td>
              ))}
            </tr>
          ))
        ) : (
          <tr>
            <td colSpan={columns.length} className="text-center">
              No data found
            </td>
          </tr>
        )}
      </tbody>
    </table>
  );
}

export default Table;

