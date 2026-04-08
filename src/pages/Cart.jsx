import { useContext } from "react";
import { StoreContext } from "../context/StoreContext";

function Cart() {
  const { cart, removeFromCart } = useContext(StoreContext);

  // Calculate total price
  const totalPrice = cart.reduce((total, item) => total + item.price, 0);

  return (
    <div style={{ padding: "20px" }}>
      <h2>Shopping Cart</h2>

      {cart.length === 0 ? (
        <p>Your cart is empty 🛒</p>
      ) : (
        <>
          <div className="cart-container">
            {cart.map((item) => (
              <div key={item.id} className="cart-item">
                
                <img
                  src={item.images?.[0]}
                  alt={item.title}
                  className="cart-img"
                />

                <div className="cart-info">
                  <h4>{item.title}</h4>
                  <p>₹{item.price}</p>

                  <button onClick={() => removeFromCart(item.id)}>
                    Remove
                  </button>
                </div>

              </div>
            ))}
          </div>

          <h3>Total: ₹{totalPrice.toFixed(2)}</h3>
        </>
      )}
    </div>
  );
}

export default Cart;