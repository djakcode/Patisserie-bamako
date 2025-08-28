import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-pink-100 py-10 mt-10">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 px-6">
        <div>
          <h3 className="text-lg font-bold text-pink-600">Glaces Bamako</h3>
          <p className="text-gray-600 mt-2">
            Les meilleures glaces artisanales de Bamako.
          </p>
        </div>
        <div>
          <h4 className="font-semibold text-pink-600">Navigation</h4>
          <ul className="mt-2 space-y-2 text-gray-700">
            <li>
              <Link to="/">Accueil</Link>
            </li>
            <li>
              <Link to="/catalogue">Catalogue</Link>
            </li>
            <li>
              <Link to="/commande">Commande</Link>
            </li>
            <li>
              <Link to="/contact">Contact</Link>
            </li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold text-pink-600">Contact</h4>
          <p className="text-gray-700 mt-2">📍 Bamako, Mali</p>
          <p className="text-gray-700">📞 +223 99 99 99 99</p>
        </div>
      </div>
      <p className="text-center text-gray-500 mt-6 text-sm">
        © 2025 Glaces Bamako. Tous droits réservés.
      </p>
    </footer>
  );
};

export default Footer;
