import { useContext } from "react";
import { StoreContext } from "../context/StoreContext";
import ProductCard from "../components/ProductCard";

function ProductList() {
  const { products } = useContext(StoreContext);

  if (!products || products.length === 0) {
    return <h2 style={{ padding: "20px" }}>Loading products...</h2>;
  }

  return (
    <div className="products">
      {products.map(product => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}

export default ProductList;