import { motion } from "framer-motion";

const Contact = () => {
  return (
    <section className="bg-white py-16">
      <div className="container mx-auto text-center">
        <h2 className="text-3xl font-bold text-pink-800 mb-6">
          Contactez-nous
        </h2>
        <motion.form
          initial={{ opacity: 0 }}
          whileHover={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="max-w-lg mx-auto bg-pink-50 p-6 rounded-lg shadow-md"
        >
          <input
            type="text"
            placeholder="Votre nom"
            className="w-full p-3 rounded border"
          />
          <input
            type="email"
            placeholder="Votre email"
            className="w-full p-3 mb-4 rounded border"
          />
          <textarea
            rows="5"
            className="w-full p-3 mb-4 rounded border"
          ></textarea>
          <button className="bg-pink-600 text-white px-6 py-3 rounded-full hover:bg-pink-700 transition duration-300">
            Envoyer
          </button>
        </motion.form>
      </div>
    </section>
  );
};

export default Contact;
