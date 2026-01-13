import "./SelectField.css";
import React from "react";

const SelectField = ({
  label,
  name,
  value,
  onChange,
  options = [], 
  error,
  width = "350px",
  height = "50px",
  borderColor = "#cbd5e0",
  icon = null,
  placeholder = "اختر...", 
}) => {
  return (
    <div className="select">
      {label && <p className="text">{label}</p>}

      <div className="select-wrapper" style={{ width, height, borderColor }}>
        {icon && <span className="select-icon">{icon}</span>}

        <select
          name={name}
          value={value}
          onChange={onChange}
          className="select-form"
          style={{ paddingLeft: icon ? "36px" : "12px" }}
        >
          <option value="" disabled>
            {placeholder}
          </option>

          {options.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
      </div>

      {error && <p className="field-error">{error}</p>}
    </div>
  );
};

export default SelectField;
