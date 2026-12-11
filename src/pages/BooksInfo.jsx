import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { Link, useParams } from "react-router-dom";
import Book from "../assets/components/ui/book";
import Price from "../assets/components/ui/price";
import Rating from "../assets/components/ui/rating";

const BooksInfo = ({ books, cart, addToCart }) => {
  const { id } = useParams();
  const book = books.find((book) => +book.id === +id);
  const [added, setAdded] = React.useState(false);

  function addBookToCart(book) {
    addToCart(book);
    setAdded(true);
  }

  React.useEffect(() => {
    const dupe = cart.find((cartBook) => +cartBook.id === +id);
    setAdded(Boolean(dupe));
  }, [cart, id]);

  if (!book) {
    return (
      <main id="books__main">
        <div className="container">
          <p>Book not found.</p>
          <Link to="/books">Back to books</Link>
        </div>
      </main>
    );
  }

  return (
    <div id="books__body">
      <main id="books__main">
        <div className="container container__book--selected">
          <div className="row">
            <div className="book__selected--top">
              <Link to="/books" className="book__link">
                <FontAwesomeIcon icon="arrow-left" />
              </Link>
              <Link to="/books" className="book__link">
                <h2 className="book__selected--title--top">Books</h2>
              </Link>
            </div>
            <div className="book__selected">
              <figure className="book__selected--figure">
                <img src={book.url} 
                alt="" className="book__selected--img" />
              </figure>
              <div className="book__selected--description">
                <h2 className="book__selected--title">
                  {book.title}
                </h2>
                <Rating rating={book.rating} />
                <div className="book__selected--price">
                  <Price originalPrice={book.originalPrice} salePrice={book.salePrice} />
                </div>
                <div className="book__summary">
                  <h3 className="book__summary--title">Summary</h3>
                  <p className="book__summary--para">
                    lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed euismod, nunc ut aliquam lacinia, nunc nisl aliquam nisl, eget aliquam nunc nisl eget nunc. Sed euismod, nunc ut aliquam lacinia, nunc nisl aliquam nisl, eget aliquam nunc nisl eget nunc.
                  </p>
                  <p className="book__summary--para">
                    lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed euismod, nunc ut aliquam lacinia, nunc nisl aliquam nisl, eget aliquam nunc nisl eget nunc. Sed euismod, nunc ut aliquam lacinia, nunc nisl aliquam nisl, eget aliquam nunc nisl eget nunc.
                  </p>
                </div>
                {added ? (
                  <button className="btn" disabled>
                    Added to Cart
                  </button>
                ) : (
                  <button className="btn" onClick={() => addBookToCart(book)}>
                    Add to Cart
                  </button>
                )}
              </div>
            </div>
          </div>
          <div className="books__container">
            <div className="row">
              <h2 className="book__selected--top">Recommended Books</h2>
            </div>
            <div className="books">
              {books
                .filter((book) => +book.rating === 5 && +book.id !== +id)
                .slice(0, 4)
                .map((book) => <Book book={book} key={book.id} />)}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default BooksInfo;
