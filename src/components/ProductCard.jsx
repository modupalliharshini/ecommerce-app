import { Link } from "react-router-dom";
import { useContext } from "react";
import { StoreContext } from "../context/StoreContext";

function ProductCard({ product }) {
  const { addToCart } = useContext(StoreContext);

  return (
    <div className="card">
  <img src={product.images[0]} alt={product.title} />

  <h3>{product.title.slice(0, 40)}...</h3>
  <p>₹{product.price}</p>

  <div>
    <Link to={`/product/${product.id}`}>View</Link>
    <button onClick={() => addToCart(product)}>
      Add to Cart
    </button>
  </div>
</div>
  );
}

export default ProductCard;