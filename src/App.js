import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import React, { useState } from "react";
import Footer from "./assets/components/Footer";
import Nav from "./assets/components/Nav";
import Home from "./Home";
import Books from "./pages/Books";
import BooksInfo from "./pages/BooksInfo";
import { books } from "./data";
import Cart from "./pages/Cart";

function App() {
  const [cart, setCart] = useState([]);

  function addToCart(book) {
    setCart((currentCart) => {
      if (currentCart.some((item) => item.id === book.id)) {
        return currentCart;
      }

      return [...currentCart, { ...book, quantity: 1 }];
    });
  }

  function updateCartQuantity(bookId, quantity) {
    setCart((currentCart) =>
      currentCart.map((item) =>
        item.id === bookId ? { ...item, quantity } : item
      )
    );
  }

  function removeFromCart(bookId) {
    setCart((currentCart) => currentCart.filter((item) => item.id !== bookId));
  }

  function completeCheckout() {
    setCart([]);
  }

  const numberOfItems = cart.reduce((total, item) => total + item.quantity, 0);

  return (
    <Router>
      <div className="App">
        <Nav numberOfItems={numberOfItems} />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/books" element={<Books />} />
          <Route
            path="/books/:id"
            element={
              <BooksInfo
                books={books}
                cart={cart}
                addToCart={addToCart}
              />
            }
          />
          <Route
            path="/cart"
            element={
              <Cart
                cart={cart}
                onQuantityChange={updateCartQuantity}
                onRemove={removeFromCart}
                onCheckout={completeCheckout}
              />
            }
          />
        </Routes>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
