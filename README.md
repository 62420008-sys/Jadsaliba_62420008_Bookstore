# Oak & Ink — Online Bookstore

CSCI426 Advanced Web Programming · Phase 1 · React frontend demo.

A warm brown and cream bookstore with 12 Marvel, DC Comics and graphic novel titles. The redesign preserves the original layout and functionality while replacing the catalog, with an editorial home page, sidebar catalog filters, revised book details, cart, about and contact layouts. It includes six pages: Home, Books, Book Details (dynamic route), About, Contact, and Cart.

## Run locally

Requirements: Node.js 20.19+ or 22.12+ and npm. From this folder:

```bash
npm install
npm run dev
```

Open the localhost link shown in the terminal. For a production build, run `npm run build`; to preview the build, run `npm run preview`.

## Features

- Search by title, author or genre; genre filter and six-book pagination.
- Dynamic book-details route, reusable BookCard, Navbar and Footer components.
- Stock counts and stock-limited cart quantities; add to cart, change quantities, remove items, calculated total and demo checkout.
- Cart persists in localStorage; no backend, real payment or email service.
- Contact form validates name, email and message locally.
- Responsive CSS, keyboard focus styling and mobile navigation.

## Technologies

React 18, JSX, CSS, Vite, React Router (HashRouter for static hosting), localStorage.

## Structure

```text
src/
  components/BookCard.jsx
  data/Books.js
  layouts/Navbar.jsx, Footer.jsx
  pages/HomePage.jsx, BooksPage.jsx, BookDetailsPage.jsx
        AboutPage.jsx, ContactPage.jsx, CartPage.jsx
  App.jsx, App.css, main.jsx, config.js
public/covers/   Original SVG illustrations
```

## Screenshots

Capture fresh screenshots after running this updated version locally.

## Git and deployment

Start a repository after extraction if you do not already have one. Make genuine commits as you modify and test the project. Create a repository in your own GitHub account and follow its instructions to push. On Vercel or Netlify, import the repository, use the Vite framework, build command `npm run build`, output folder `dist`. Hash-based routes also work on static GitHub Pages with a Vite build. No repository or live deployment is created by this archive.

## Credits and scope

AI-assisted starter implementation created with ChatGPT, based on the supplied Phase 1 requirements. Book titles and authors identify existing works; descriptions are original short summaries, prices are illustrative, and SVG covers are original demo designs rather than official publisher covers. Review, customize and understand the code, and follow your course's academic integrity and disclosure rules. Prepare an accurate contribution statement yourself; do not invent contributions or commit history.

## Published book cover sources
The catalog requests published edition covers from the Open Library Covers API using ISBNs. Internet access is required; if an image cannot load, the original local illustration is shown. Image availability has not been verified in the browser. Covers belong to their respective rights holders.

- https://openlibrary.org/isbn/9780785110712
- https://openlibrary.org/isbn/9780785122586
- https://openlibrary.org/isbn/9780785156598
- https://openlibrary.org/isbn/9780785166979
- https://openlibrary.org/isbn/9780785143413
- https://openlibrary.org/isbn/9781302900533
- https://openlibrary.org/isbn/9781401207526
- https://openlibrary.org/isbn/9781401229788
- https://openlibrary.org/isbn/1401202527
- https://openlibrary.org/isbn/9781582406725
- https://openlibrary.org/isbn/9781620100004
- https://openlibrary.org/isbn/9781593070946
