import React, {useState, useEffect} from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { store } from '../config.js';
export default function Navbar({count}) {
  const [open,setOpen]=useState(false);
  const {pathname}=useLocation();
  useEffect(()=>setOpen(false),[pathname]);
  return <><a className="skip" href="#main-content" onClick={e=>{e.preventDefault();document.getElementById('main-content').focus();}}>Skip to content</a><header className="header"><div className="container nav-inner">
    <Link to="/" className="brand"><span className="brand-icon" aria-hidden="true">◈</span>{store.name}<span className="brand-dot">.</span></Link>
    <button className="menu-button" onClick={()=>setOpen(!open)} aria-expanded={open} aria-controls="site-nav">{open?'Close':'Menu'} ☰</button>
    <nav id="site-nav" className={open?'nav open':'nav'} aria-label="Main navigation">
      <NavLink end to="/">Home</NavLink><NavLink to="/books">Books</NavLink><NavLink to="/about">About</NavLink><NavLink to="/contact">Contact</NavLink>
      <NavLink to="/cart" className="cart-link">Cart <span className="cart-count">{count}</span></NavLink>
    </nav>
  </div></header></>;
}
