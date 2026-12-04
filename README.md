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
public/covers/   Original SVG fallback illustrations
```

## Screenshots

Run `npm install` and `npm run screenshots` to build, smoke-test and capture the actual application. The PNG files are not included yet because the preparation environment could not download dependencies. Review them and commit them before submission.

| Desktop views | More views |
| --- | --- |
| [Home](screenshots/home.png) | [Books - page 2](screenshots/books-page-2.png) |
| [Books](screenshots/books.png) | [Cart](screenshots/cart.png) |
| [Book details](screenshots/details.png) | [About](screenshots/about.png) |
| [Contact](screenshots/contact.png) | [Mobile](screenshots/mobile.png) |

See [screenshot instructions](screenshots/README.md). Once captured, the following gallery displays the real UI:

![Home page](screenshots/home.png)
![Books catalog](screenshots/books.png)
![Book details](screenshots/details.png)
![Mobile catalog](screenshots/mobile.png)

## Git and deployment

The archive includes local Git history for the supplied snapshot and actual assisted changes, attributed to ChatGPT rather than the student. See `git log --oneline`. Create a repository in your own GitHub account and push it after reviewing the project and committing your own verification changes. Import the repository on Vercel; `vercel.json` specifies the build settings. No remote repository or live deployment has been created. See [submission instructions](docs/SUBMISSION.md).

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
