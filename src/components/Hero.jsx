import { motion } from "framer-motion";
import hero from "../images/chocolat.jpg";

const Hero = () => {
  return (
    <section className="relative bg-pink-100 py-20">
      <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center">
        <motion.div
          initial={{ opacity: 0, x: -80 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="flex-1"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-pink-600">
            Dégustez les meilleures glaces de Bamako 🍦
          </h1>
          <p className="mt-4 text-gray-700">
            Fraîches, délicieuses et préparées avec amour ❤️.
          </p>
          <button className="mt-6 px-6 py-3 bg-pink-500 text-white rounded-lg shadow hover:bg-pink-600 transition duration-300">
            Commander maintenant
          </button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 80 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="flex-1 mt-8 md:mt-0"
        >
          <img
            src={hero}
            alt="Image de gateau au chololat"
            className="rounded-2xl shadow-lg"
          />
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
