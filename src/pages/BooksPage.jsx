import React,{useState} from 'react';
import {books} from '../data/Books.js';
import BookCard from '../components/BookCard.jsx';
const pageSize=6;
const genres=['All genres',...new Set(books.map(b=>b.genre))];
export default function BooksPage(){
  const [query,setQuery]=useState(''); const [genre,setGenre]=useState('All genres'); const [page,setPage]=useState(1);
  const filtered=books.filter(b=>(genre==='All genres'||b.genre===genre)&&`${b.title} ${b.author} ${b.genre}`.toLowerCase().includes(query.trim().toLowerCase()));
  const pageCount=Math.max(1,Math.ceil(filtered.length/pageSize));
  return <section className="container page"><div className="page-heading"><p className="eyebrow">THE COLLECTION</p><h1>Browse books.</h1><p className="lead">Find your next chapter by title, author or genre.</p></div><div className="catalog-layout">
    <div className="filters"><h2>Refine your search</h2><label>Search books<input type="search" placeholder="Search title or author…" value={query} onChange={e=>{setQuery(e.target.value);setPage(1);}}/></label><label>Genre<select value={genre} onChange={e=>{setGenre(e.target.value);setPage(1);}}>{genres.map(g=><option key={g}>{g}</option>)}</select></label></div>
    <div className="catalog-content"><p className="results" aria-live="polite">{filtered.length} {filtered.length===1?'book':'books'} found</p>
    {filtered.length?<><div className="book-grid catalog">{filtered.slice((page-1)*pageSize,page*pageSize).map(b=><BookCard key={b.id} book={b}/>)}</div><div className="pagination" aria-label="Pagination"><button disabled={page===1} onClick={()=>setPage(p=>p-1)}>← Previous</button>{Array.from({length:pageCount},(_,i)=><button key={i} aria-current={page===i+1?'page':undefined} className={page===i+1?'selected':''} onClick={()=>setPage(i+1)}>{i+1}</button>)}<button disabled={page===pageCount} onClick={()=>setPage(p=>p+1)}>Next →</button></div></>:<div className="empty"><h2>No books found</h2><p>Try another title, author or genre.</p><button className="button" onClick={()=>{setQuery('');setGenre('All genres');setPage(1);}}>Reset filters</button></div>}
  </div></div></section>;
}
