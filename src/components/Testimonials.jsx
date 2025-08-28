import { motion } from "framer-motion";

const avis = [
  { name: "Awa", text: "Les meilleures glaces de Bamako ! 😍" },
  { name: "Moussa", text: "Super service et qualité incroyable." },
  { name: "Fatou", text: "J’adore la glace à la mangue 🍹" },
];

const Testimonials = () => {
  return (
    <section className="bg-pink-100 py-12">
      <div className="container mx-auto text-center">
        <h2 className="text-3xl font-bold text-pink-800 mb-8">
          Ce que disent nos clients
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {avis.map((avi, index) => (
            <motion.div
              key={index}
              whileHover={{ scale: 1.05 }}
              className="bg-white rounded-lg shadow-md p-6"
            >
              <p className="italic mb-4">“{avi.text}” </p>
              <h4 className="font-semibold text-pink-700">- {avi.name}</h4>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
