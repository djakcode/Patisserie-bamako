import Products from "../components/Products";

const Catalogue = () => {
  return (
    <div className="pt-20">
      <h1 className="text-3xl md:text-4xl font-bold text-center mb-8 text-pink-600">
        Catalogue de nos Glaces & Gateaux
      </h1>
      <Products />
    </div>
  );
};

export default Catalogue;
