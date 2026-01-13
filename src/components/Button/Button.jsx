import React from "react";
import "./CustomButton.css";

const Button = ({
  text = "Button",
  backgroundColor = "#1f7a3f",
  textColor = "#fff",
  border = "none",
  width = "100%",
  height = "44px",
  onClick = () => {},
  type = "button"
}) => {
  return (
    <button
      className="custom-button"
      style={{
        backgroundColor,
        color: textColor,
        border,
        width,
        height,
      }}
      onClick={onClick}
      type={type}
    >
      {text}
    </button>
  );
};

// Memoization: Button يُستخدم كثيراً، لا حاجة لإعادة render إذا لم تتغير props
export default React.memo(Button);
