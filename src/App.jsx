import React, { useState, useEffect } from 'react';
import { HashRouter, Routes, Route, useLocation, Link } from 'react-router-dom';
import Navbar from './layouts/Navbar.jsx';
import Footer from './layouts/Footer.jsx';
import HomePage from './pages/HomePage.jsx';
import BooksPage from './pages/BooksPage.jsx';
import BookDetailsPage from './pages/BookDetailsPage.jsx';
import AboutPage from './pages/AboutPage.jsx';
import ContactPage from './pages/ContactPage.jsx';
import CartPage from './pages/CartPage.jsx';
import { books } from './data/Books.js';
import { store } from './config.js';
const storageKey = `${store.theme}-comic-bookstore-cart-v2`;
function loadCart() {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey) || '{}');
    return Object.fromEntries(Object.entries(saved).filter(([id,q]) => books.some(b => b.id === Number(id)) && Number.isInteger(q) && q > 0 && q <= books.find(b => b.id === Number(id)).stock));
  } catch { return {}; }
}
function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  return null;
}
export default function App() {
  const [cart, setCart] = useState(loadCart);
  useEffect(() => { try { localStorage.setItem(storageKey, JSON.stringify(cart)); } catch {} }, [cart]);
  function updateQuantity(id, amount) {
    setCart(old => {
      const next = { ...old }; const quantity = Math.min(books.find(b => b.id === id)?.stock ?? 0, (next[id] || 0) + amount);
      if (quantity <= 0) delete next[id]; else next[id] = quantity;
      return next;
    });
  }
  function removeBook(id) { setCart(old => { const next = { ...old }; delete next[id]; return next; }); }
  const count = Object.values(cart).reduce((sum,q) => sum+q, 0);
  return <HashRouter><ScrollToTop/><div className={`site ${store.theme}`}>
    <Navbar count={count}/><main id="main-content" tabIndex={-1}><Routes>
      <Route path="/" element={<HomePage/>}/>
      <Route path="/books" element={<BooksPage/>}/>
      <Route path="/books/:id" element={<BookDetailsPage cart={cart} addBook={id => updateQuantity(id,1)}/>}/>
      <Route path="/about" element={<AboutPage/>}/>
      <Route path="/contact" element={<ContactPage/>}/>
      <Route path="/cart" element={<CartPage cart={cart} updateQuantity={updateQuantity} removeBook={removeBook} clearCart={() => setCart({})}/>}/>
      <Route path="*" element={<section className="container page empty"><h1>Page not found</h1><Link className="button" to="/">Go home</Link></section>}/>
    </Routes></main><Footer/>
  </div></HashRouter>;
}
