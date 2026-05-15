import { BrowserRouter, Routes, Route } from "react-router-dom";
import { createContext, useState } from "react";

import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Catalog from "./pages/Catalog";
import BookDetails from "./pages/BookDetails";
import Login from "./pages/Login";
import Cart from "./pages/Cart";

export const CartContext = createContext();

function App() {
  const [cart, setCart] = useState([]);

  const addToCart = (book) => {
    const exists = cart.find((item) => item.id === book.id);

    if (!exists) {
      setCart([...cart, book]);
    }
  };

  // ✔️ ADD THIS
  const removeFromCart = (id) => {
    setCart(cart.filter((item) => item.id !== id));
  };

  return (
    <CartContext.Provider value={{ cart, addToCart, removeFromCart }}>
      <BrowserRouter>
        <Navbar />

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/catalog" element={<Catalog />} />
          <Route path="/book/:id" element={<BookDetails />} />
          <Route path="/login" element={<Login />} />
          <Route path="/cart" element={<Cart />} />
        </Routes>
      </BrowserRouter>
    </CartContext.Provider>
  );
}

export default App;