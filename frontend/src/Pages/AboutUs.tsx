import { motion } from "framer-motion";

function AboutUs() {
  return (
    <div className="relative min-h-screen">
      {/* Background Image */}
      <div className="absolute top-0 left-0 w-full h-full z-0">
        <img
          src="aboutus.jpeg" // put your image in public folder
          alt="Background"
          className="w-full h-full object-cover"
        />
        <div className="absolute top-0 left-0 w-full h-full bg-black opacity-30" />
      </div>

      {/* Content */}
      <motion.div
        className="relative z-10 flex flex-col items-center justify-center min-h-screen bg-gradient-to-r from-blue-50 to-blue-100"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
      >
        <motion.h1
          className="text-4xl font-bold text-yellow-500 mb-8"
          initial={{ y: -30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6 }}
        >
          About Us
        </motion.h1>

        <motion.div
          className="mx-auto w-full max-w-sm rounded-md border border-blue-300 p-4 shadow-lg bg-white mb-8"
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          <p className="text-gray-700">
            Welcome to our company! We focus on creating amazing web applications
            and delivering high-quality solutions for our clients.
          </p>
        </motion.div>

        <div className="max-w-2xl text-center px-4">
          <p className="text-gray-800 mb-4">
            Our mission is to combine creativity and technology to help businesses grow.
          </p>
          <p className="text-gray-800">
            We value innovation, transparency, and customer satisfaction above all else.
          </p>
        </div>
      </motion.div>
    </div>
  );
}

export default AboutUs;
