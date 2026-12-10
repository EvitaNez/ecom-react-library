import React, { useState } from "react";
import Book from "../assets/components/ui/book";
import { books as allBooks } from "../data";

function Books() {
  const [books, setBooks] = useState(allBooks);

  function filterBooks(event) {
    const filter = event.target.value;

    if (filter === "LOW TO HIGH") {
      setBooks(
        [...allBooks].sort(
          (a, b) =>
            (a.salePrice ?? a.originalPrice) -
            (b.salePrice ?? b.originalPrice)
        )
      );
    }
    if (filter === "HIGH TO LOW") {
      setBooks(
        [...allBooks].sort(
          (a, b) =>
            (b.salePrice ?? b.originalPrice) -
            (a.salePrice ?? a.originalPrice)
        )
      );
    }
    if (filter === "RATING") {
      setBooks([...allBooks].sort((a, b) => b.rating - a.rating));
    }
    if (filter === "RATING LOW TO HIGH") {
      setBooks([...allBooks].sort((a, b) => a.rating - b.rating));
    }
  }

  return (
    <div id="books__body">
      <main id="books__main">
        <section>
          <div className="books__container">
            <div className="row">
              <div className="books__header">
                <h2 className="section__title books__header--title">
                  All Books
                </h2>
                <select
                  id="filter"
                  defaultValue="DEFAULT"
                  onChange={filterBooks}
                >
                  <option value="DEFAULT" disabled>
                    Sort
                  </option>
                  <option value="LOW TO HIGH">Price, Low to High</option>
                  <option value="HIGH TO LOW">Price, High to Low</option>
                  <option value="RATING LOW TO HIGH">
                    Rating, Low to High
                  </option>
                  <option value="RATING">Rating, High to Low</option>
                </select>
              </div>
              <div className="books">
                {books.map((book) => (
                  <Book book={book} key={book.id} />
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

export default Books;
