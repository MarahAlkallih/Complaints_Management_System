import "./InputField.css";
import React from "react";

const InputField = ({
  label,
  type = "text",
  value,
  onChange,
  name,
  error,
  width = "350px",
  height = "50px",
  borderColor = "#cbd5e0",
  icon = null, 
}) => {
  return (
    <div className="input">
      {label && <p className="text">{label}</p>}
      <div className="input-wrapper" style={{ width, height, borderColor }}>
        {icon && <span className="input-icon">{icon}</span>}
        <input
          type={type}
          className="input-form"
          value={value}
          name={name}
          onChange={onChange}
          style={{ paddingLeft: icon ? "36px" : "12px" }}
        />
      </div>
    {error && <p className="field-error">{error}</p>}

    </div>
  );
};

export default InputField;
