import React from 'react'
import { motion } from "framer-motion";

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6 },
  },
};



const Our = () => {

  const images = [
  "src/assets/image1.png",
  "src/assets/image2.png",
  "src/assets/image3.png",
  "src/assets/image4.png",
  "src/assets/image5.png",
  "src/assets/image6.png",
];

  return (
   <section className="max-w-7xl mx-auto px-6 py-20">
      
      {/* TEXT */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="text-center max-w-2xl mx-auto mb-16"
      >
        <h1 className="text-3xl font-bold mb-4">OUR CLASSES</h1>
        <p className="text-gray-600">
          Fringilla a sed at suspendisse ut enim volutpat. Rhoncus vel est tellus quam porttitor.
        </p>
      </motion.div>

      {/* IMAGES GRID */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="grid sm:grid-cols-2 md:grid-cols-3 gap-6"
      >
        {images.map((src, index) => (
          <motion.div
            key={index}
            variants={itemVariants}
            whileHover={{ scale: 1.05 }}
            className="overflow-hidden rounded-xl shadow-lg"
          >
            <img
              src={src}
              alt={`class-${index}`}
              className="w-full h-full object-cover"
            />
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
};

export default Our;
