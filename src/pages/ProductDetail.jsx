import { useParams } from "react-router-dom";
import { useContext } from "react";
import { StoreContext } from "../context/StoreContext";

function ProductDetail() {
  const { id } = useParams();
  const { products, addToCart } = useContext(StoreContext);

  const product = products.find(p => p.id === Number(id));

  if (!product) return <p>Loading...</p>;

  return (
  <div style={{ padding: "20px" }}>
    <img 
  src={product.images[0]} 
  alt={product.title} 
  width="300" 
/>

    <h2>{product.title}</h2>
    <p>{product.description}</p>
    <h3>₹{product.price}</h3>

    <button onClick={() => addToCart(product)}>
      Add to Cart
    </button>
  </div>
);
}

export default ProductDetail;