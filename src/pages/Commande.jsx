import { useState } from "react";

const Commande = () => {
  const [name, setName] = useState("");
  const [product, setProduct] = useState("");
  const [quantity, setQuantity] = useState(1);

  const handleSubmit = (e) => {
    e.preventDefault();

    alert(`Commande envoyée : ${quantity} ${product}(s) pour ${name}`);
  };
  return (
    <div className="pt-20 px-4 md:px-20">
      <h1 className="text-3xl md:text-4xl font-bold text-center mb-8 text-pink-600">
        Passez Votre Commande
      </h1>

      <form
        onSubmit={handleSubmit}
        className="max-w-lg mx-auto bg-white shadow-lg p-8 rounded-2xl"
      >
        <div className="mb-4">
          <label className="block text-gray-700 font-semibold mb-2">
            Votre nom
          </label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full boder border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-pink-500"
            required
          />
        </div>

        <div className="mb-4">
          <label className="block text-gray-700 font-semibold mb-2">
            Produit
          </label>
          <input
            type="text"
            value={product}
            onChange={(e) => setProduct(e.target.value)}
            className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-pink-500"
            required
          />
        </div>

        <div className="mb-6">
          <label className="block text-gray-300 font-semibold mb-2">
            Quantité
          </label>
          <input
            type="number"
            value={quantity}
            min="1"
            onChange={(e) => setQuantity(e.target.value)}
            className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-pink-500"
            required
          />
        </div>

        <button
          type="submit"
          className="w-full bg-pink-500 hover:bg-pink-600 text-white font-semibold py-2 px-4 rounded-lg transition duration-300 "
        >
          Commander
        </button>
      </form>
    </div>
  );
};

export default Commande;
