import React from "react";
import Input from "./ınput";

const Form: React.FC = () => {
  return (
    <form className="flex flex-col gap-4 max-w-md mx-auto">
      
      <Input placeholder="Name" />
      <Input type="email" placeholder="Email" />

      <textarea
        placeholder="Message"
        rows={4}
        className="w-full border border-gray-300 rounded-lg px-4 py-3
                   focus:outline-none focus:border-green-500"
      />

      <button
        type="submit"
        className="bg-green-600 text-white py-3 rounded-lg font-semibold
                   hover:bg-green-700 transition"
      >
        Send Message
      </button>
    </form>
  );
};

export default Form;

