import React from "react";
import { HiOutlineOfficeBuilding, HiOutlineClipboardList } from "react-icons/hi";
import { MdOutlineEmojiEvents } from "react-icons/md";

const Benefits = () => {
  return (
    <section className="max-w-7xl mx-auto px-6 py-20">
      
      {/* HEADER */}
      <div className="text-center max-w-2xl mx-auto mb-16">
        <h1 className="text-3xl md:text-4xl font-bold mb-4">
          MORE THAN JUST A GYM.
        </h1>
        <p className="text-gray-600">
          We provide world class fitness equipment, trainers and classes to get
          you to your ultimate fitness goals with ease. We provide true care into
          each and every member.
        </p>
      </div>

      {/* BENEFITS */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
        
        {/* CARD 1 */}
        <div className="bg-white rounded-2xl shadow-md p-8 text-center hover:shadow-xl transition">
          <HiOutlineOfficeBuilding className="text-green-600 text-4xl mx-auto mb-4" />
          <h2 className="text-xl font-semibold mb-3">
            State of the Art Facilities
          </h2>
          <p className="text-gray-600 text-sm">
            Neque adipiscing amet amet enim. Feugiat dolor enim fermentum in a
            in lectus pellentesque. Ullamcorper et.
          </p>
        </div>

        {/* CARD 2 */}
        <div className="bg-white rounded-2xl shadow-md p-8 text-center hover:shadow-xl transition">
          <HiOutlineClipboardList className="text-green-600 text-4xl mx-auto mb-4" />
          <h2 className="text-xl font-semibold mb-3">
            100's of Diverse Classes
          </h2>
          <p className="text-gray-600 text-sm">
            Eu ipsum id egestas risus tempus enim semper felis quis. Nec
            consectetur ac venenatis facilisi est. Eget ac turpis id.
          </p>
        </div>

        {/* CARD 3 */}
        <div className="bg-white rounded-2xl shadow-md p-8 text-center hover:shadow-xl transition">
          <MdOutlineEmojiEvents className="text-green-600 text-4xl mx-auto mb-4" />
          <h2 className="text-xl font-semibold mb-3">
            Expert and Pro Trainers
          </h2>
          <p className="text-gray-600 text-sm">
            Fusce vestibulum aliquam ut cras. Nisl lectus egestas sapien nisl.
            Lacus at mi sit pellentesque. Congue parturient.
          </p>
        </div>

      </div>
    </section>
  );
};

export default Benefits;
