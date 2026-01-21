import { Link } from "react-router-dom";

const Home = () => {
  return (
    <section className="max-w-7xl mx-auto px-6 py-20 grid grid-cols-1 md:grid-cols-2 items-center gap-12">
      
      {/* LEFT - TEXT */}
      <div className="space-y-6">
        <img
          src="/src/assets/HomePageText.png"
          alt="Hero Text"
          className="max-w-sm"
        />

        <h1 className="text-3xl md:text-4xl font-bold text-gray-800 leading-tight">
          Unrivaled Gym. Unparalleled Training Fitness Classes.
        </h1>

        <p className="text-gray-600 text-lg leading-relaxed">
          World class studios to get the body shapes that you dream of.
          Get your dream body now.
        </p>

        <div className="flex gap-4">
          <Link to="/register" className="bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 transition">
            Join Now
          </Link>
          <Link to="/our" className="border border-green-600 text-green-600 px-6 py-3 rounded-lg hover:bg-green-50 transition">
            Learn More
          </Link>
        </div>
      </div>

      {/* RIGHT - IMAGE */}
      <div className="flex justify-center">
        <img
          src="/src/assets/HomePageGraphic.png"
          alt="Fitness"
          className="w-full max-w-md"
        />
      </div>
    </section>
  );
};

export default Home;
