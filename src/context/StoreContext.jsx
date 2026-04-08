import { createContext, useState, useEffect } from "react";
import axios from "axios";

export const StoreContext = createContext();

export const StoreProvider = ({ children }) => {
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);

  // Fetching products
 useEffect(() => {
  // axios.get("https://fakeapi.platzi.com/en/rest/products")
  axios.get("https://api.escuelajs.co/api/v1/products")
    .then(res => {
      console.log("API DATA:", res.data); // 👈 ADD THIS
      setProducts(Array.isArray(res.data) ? res.data : []);
    })
    .catch(err => {
      console.error("API ERROR:", err);
      setProducts([]);
    });
}, []);

  
  const addToCart = (product) => {
    setCart([...cart, product]);
  };

  
  const removeFromCart = (id) => {
    setCart(cart.filter(item => item.id !== id));
  };

  return (
    <StoreContext.Provider value={{
      products,
      cart,
      addToCart,
      removeFromCart
    }}>
      {children}
    </StoreContext.Provider>
  );
};