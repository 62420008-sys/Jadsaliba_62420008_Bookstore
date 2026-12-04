import React from 'react';
import {Link} from 'react-router-dom';
import {store} from '../config.js';
export default function Footer(){return <footer><div className="container footer-inner"><div><Link to="/" className="brand">✦ {store.name}.</Link><p>{store.tagline}</p></div><div className="footer-links"><Link to="/books">Explore books</Link><Link to="/about">About us</Link><Link to="/contact">Contact</Link></div><small>© 2026 {store.name} · CSCI426 demo project</small></div></footer>}
