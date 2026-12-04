// Demo catalog: illustrative stock and prices; published cover image URLs with local fallback.
export const books = [
  {
    "id": 1,
    "title": "Spider-Man: Blue",
    "author": "Jeph Loeb",
    "genre": "Marvel",
    "price": 19.99,
    "stock": 15,
    "description": "Peter Parker remembers his early days as Spider-Man and his relationship with Gwen Stacy.",
    "cover": "cover01.svg",
    "isbn": "9780785110712"
  },
  {
    "id": 2,
    "title": "Iron Man: Extremis",
    "author": "Warren Ellis",
    "genre": "Marvel",
    "price": 17.99,
    "stock": 8,
    "description": "Tony Stark faces a dangerous new technology that changes the future of his armor.",
    "cover": "cover02.svg",
    "isbn": "9780785122586"
  },
  {
    "id": 3,
    "title": "The Infinity Gauntlet",
    "author": "Jim Starlin",
    "genre": "Marvel",
    "price": 24.99,
    "stock": 12,
    "description": "Marvel heroes unite against Thanos and the power of the Infinity Gems.",
    "cover": "cover03.svg",
    "isbn": "9780785156598"
  },
  {
    "id": 4,
    "title": "Thor: God of Thunder",
    "author": "Jason Aaron",
    "genre": "Marvel",
    "price": 22.5,
    "stock": 10,
    "description": "Thor confronts a mysterious enemy who hunts gods across time.",
    "cover": "cover04.svg",
    "isbn": "9780785166979"
  },
  {
    "id": 5,
    "title": "Captain America: Winter Soldier",
    "author": "Ed Brubaker",
    "genre": "Marvel",
    "price": 21.99,
    "stock": 7,
    "description": "Captain America faces a mysterious assassin connected to his past.",
    "cover": "cover05.svg",
    "isbn": "9780785143413"
  },
  {
    "id": 6,
    "title": "Black Panther: A Nation Under Our Feet",
    "author": "Ta-Nehisi Coates",
    "genre": "Marvel",
    "price": 18.99,
    "stock": 9,
    "description": "T’Challa confronts unrest and political change in Wakanda.",
    "cover": "cover06.svg",
    "isbn": "9781302900533"
  },
  {
    "id": 7,
    "title": "Batman: Year One",
    "author": "Frank Miller",
    "genre": "DC Comics",
    "price": 16.99,
    "stock": 14,
    "description": "Bruce Wayne begins his mission to protect Gotham City.",
    "cover": "cover07.svg",
    "isbn": "9781401207526"
  },
  {
    "id": 8,
    "title": "Wonder Woman: Earth One",
    "author": "Grant Morrison",
    "genre": "DC Comics",
    "price": 23.99,
    "stock": 6,
    "description": "Diana leaves her island home and discovers the world beyond it.",
    "cover": "cover08.svg",
    "isbn": "9781401229788"
  },
  {
    "id": 9,
    "title": "Superman: Birthright",
    "author": "Mark Waid",
    "genre": "DC Comics",
    "price": 20.99,
    "stock": 11,
    "description": "Clark Kent discovers his heritage and becomes a symbol of hope.",
    "cover": "cover09.svg",
    "isbn": "1401202527"
  },
  {
    "id": 10,
    "title": "The Walking Dead, Vol. 1",
    "author": "Robert Kirkman",
    "genre": "Graphic Novel",
    "price": 14.99,
    "stock": 5,
    "description": "Survivors navigate a world transformed by the dead.",
    "cover": "cover10.svg",
    "isbn": "9781582406725"
  },
  {
    "id": 11,
    "title": "Scott Pilgrim’s Precious Little Life",
    "author": "Bryan Lee O’Malley",
    "genre": "Graphic Novel",
    "price": 13.99,
    "stock": 18,
    "description": "Scott’s life changes when he meets Ramona Flowers.",
    "cover": "cover11.svg",
    "isbn": "9781620100004"
  },
  {
    "id": 12,
    "title": "Hellboy: Seed of Destruction",
    "author": "Mike Mignola",
    "genre": "Graphic Novel",
    "price": 19.5,
    "stock": 4,
    "description": "A paranormal investigator discovers a mystery connected to his origins.",
    "cover": "cover12.svg",
    "isbn": "9781593070946"
  }
];
export const localCoverUrl = book => `${import.meta.env.BASE_URL}covers/${book.cover}`;
export const coverUrl = book => book.isbn ? `https://covers.openlibrary.org/b/isbn/${book.isbn}-L.jpg?default=false` : localCoverUrl(book);
export const money = value => `$${value.toFixed(2)}`;
