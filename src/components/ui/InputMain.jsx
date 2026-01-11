import React, { forwardRef } from "react";
import "./InputMain.css";


const InputMain = forwardRef(
  ({ label, id, type, placeholder, ...props }, ref) => {
    return (
      <div className="input-main-group">
        <label htmlFor={id}>{label}</label>
        <input
          ref={ref} 
          type={type}
          id={id}
          placeholder={placeholder}
          {...props}
        />
      </div>
    );
  }
);

export default InputMain;
