import React from "react";
import Form from "../../components/form";

const Contact: React.FC = () => {
  return (
    <section className="max-w-7xl mx-auto px-6 py-20">
      <div className="grid md:grid-cols-2 gap-12 items-center">
        
        {/* LEFT CONTENT */}
        <div>
          <h1 className="text-3xl md:text-4xl font-bold mb-6">
            <span className="text-green-600">JOIN NOW</span> TO GET IN SHAPE
          </h1>

          <p className="text-gray-600 leading-relaxed">
            Congue adipiscing risus commodo placerat. Tellus et in feugiat nisl
            sapien vel rhoncus. Placerat at in enim pellentesque. Nulla adipiscing
            leo egestas nisi elit risus sit. Nunc cursus sagittis.
          </p>
        </div>

        {/* RIGHT FORM */}
        <div className="bg-white shadow-lg rounded-2xl p-8">
          <Form />
        </div>
      </div>
    </section>
  );
};

export default Contact;
