import React from "react";

function Button({ children, onClick, className = "btn btn-primary", ...props }) {
  return (
    <button onClick={onClick} className={className} {...props}>
      {children}
    </button>
  );
}

export default Button;
