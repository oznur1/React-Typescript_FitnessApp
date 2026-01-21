import React from "react";

interface InputProps {
  type?: React.HTMLInputTypeAttribute;
  placeholder: string;
  disabled?: boolean;
}

const Input: React.FC<InputProps> = ({
  type = "text",
  placeholder,
  disabled = false,
}) => {
  return (
    <input
      type={type}
      placeholder={placeholder}
      disabled={disabled}
      className="w-full border border-gray-300 rounded-lg px-4 py-3
                 focus:outline-none focus:border-green-500"
    />
  );
};

export default Input;
