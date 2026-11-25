/* EXAMPLE ONLY: copy a line from here into the "books" list of your own data/downloads.js. This file is not loaded by the site.
   BOOK COVERS: put the picture in  assets/books/covers/   (about 600 x 850 px, portrait JPG/PNG/WebP, short name, no spaces).
   Fields:
     title    : book title (required)
     year     : publication year
     pub      : publisher / series line shown under the title
     by       : author line used on the drawn cover (optional)
     lang     : e.g. "English" (optional)
     note     : short note, e.g. "Edited volume" (optional)
     cover    : path of the cover picture  ->  "assets/books/covers/rudraksha-2025.jpg"   (leave "" to draw a cover)
     file     : path of the PDF            ->  "assets/books/rudraksha-2025.pdf"          (leave "" if not online yet)
     download : true = show a Download button, false = read online only
     link     : publisher page, shown when there is no PDF (optional)                                                   */
window.DOWNLOADS_EXAMPLE = {
  books: [
    { title: "Title of the book", year: 2025, pub: "Publisher name", lang: "English",
      cover: "assets/books/covers/book-name-2025.jpg",   // <- COVER PICTURE
      file: "assets/books/book-name-2025.pdf",            // <- PDF (optional)
      download: true },
    // copy the block above for each new book
  ]
};
