import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { useState } from "react";

// TODO: check responsiveness for mobile device
const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <motion.nav
      initial={{ y: -80, ocapity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="bg-pink-200 shadow-md fixed w-full top-0 z-50"
    >
      <div className="container mx-auto flex justify-between items-center p-4">
        <h1 className="text-2xl font-bold text-pink-800">🍦 Glaces Bamako</h1>
        <ul className="flex gap-6 text-lg">
          <li>
            <Link to="/" className="hover:text-pink-600">
              Acceuil
            </Link>
          </li>
          <li>
            <Link to="/catalogue" className="hover:text-pink-600">
              Catalogue
            </Link>
          </li>
          <li>
            <Link to="/commande" className="hover:text-pink-600">
              Commande
            </Link>
          </li>
          <li>
            <Link to="/contact" className="hover:text-pink-600">
              Contact
            </Link>
          </li>
          <button
            className="inline-block md:hidden text-pink-600"
            onClick={() => setIsOpen(!isOpen)}
          >
            ☰
          </button>
          {isOpen && (
            <div className="inline-block md:hidden bg-pink-50 px-6 py-4 space-y-2">
              <Link to="/" onClick={() => setIsOpen(false)}>
                Accueil
              </Link>
              <Link to="/catalogue" onClick={() => setIsOpen(false)}>
                Catalogue
              </Link>
              <Link to="/commande" onClick={() => setIsOpen(false)}>
                Commander
              </Link>
              <Link to="/contact" onClick={() => setIsOpen(false)}>
                Contact
              </Link>
            </div>
          )}
        </ul>
      </div>
    </motion.nav>
  );
};

export default Navbar;
