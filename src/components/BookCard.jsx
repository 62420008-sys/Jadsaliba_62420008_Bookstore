import React from 'react';
import {Link} from 'react-router-dom';
import {coverUrl,money, localCoverUrl } from '../data/Books.js';
export default function BookCard({book}) {return <article className="book-card">
  <Link className="cover-stage" to={`/books/${book.id}`} aria-label={`View ${book.title}`}><img src={coverUrl(book)} onError={e => { e.currentTarget.onerror = null; if (e.currentTarget.getAttribute("src") !== localCoverUrl(book)) e.currentTarget.src = localCoverUrl(book); }} alt={`Illustrated cover of ${book.title}`} loading="lazy"/></Link>
  <div className="book-body"><span className="genre">{book.genre}</span><h3><Link to={`/books/${book.id}`}>{book.title}</Link></h3><p className="author">{book.author}</p>
  <p className="stock-label">{book.stock} copies in stock</p><div className="book-bottom"><strong>{money(book.price)}</strong><Link className="button small outline" to={`/books/${book.id}`}>View <span aria-hidden="true">→</span></Link></div></div>
</article>}
