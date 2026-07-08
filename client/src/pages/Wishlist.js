import React, {
  useEffect,
  useState,
} from "react";

import axios from "axios";

function Wishlist() {

  const [wishlistBooks,
    setWishlistBooks] =
    useState([]);

  useEffect(() => {

    fetchWishlist();

  }, []);

  /* FETCH WISHLIST */

  const fetchWishlist =
    async () => {

      try {

        const userEmail =
          localStorage.getItem(
            "userEmail"
          );

        const response =
          await axios.get(
            "http://localhost:5000/books"
          );

        const allBooks =
          response.data;

        let savedWishlist =
          JSON.parse(
            localStorage.getItem(
              `wishlist_${userEmail}`
            )
          ) || [];

        /* REMOVE DELETED BOOKS */

        const updatedWishlist =
          savedWishlist.filter(
            (wishBook) =>
              allBooks.some(
                (dbBook) =>
                  dbBook.id ===
                  wishBook.id
              )
          );

        localStorage.setItem(
          `wishlist_${userEmail}`,
          JSON.stringify(
            updatedWishlist
          )
        );

        setWishlistBooks(
          updatedWishlist
        );

      } catch (error) {

        console.log(error);

      }

    };

  /* REMOVE BOOK */

  const removeFromWishlist =
    (id) => {

      const userEmail =
        localStorage.getItem(
          "userEmail"
        );

      const updatedWishlist =
        wishlistBooks.filter(
          (book) =>
            book.id !== id
        );

      localStorage.setItem(
        `wishlist_${userEmail}`,
        JSON.stringify(
          updatedWishlist
        )
      );

      setWishlistBooks(
        updatedWishlist
      );

      alert(
        "Removed from Wishlist"
      );

    };

  return (

    <div className="search-page">

      <h1>
        My Wishlist
      </h1>

      <div className="books-grid">

        {wishlistBooks.length === 0 ? (

          <h2>
            No Wishlist Books Added
          </h2>

        ) : (

          wishlistBooks.map(
            (book) => (

              <div
                className="book-card"
                key={book.id}
              >

                <img
                  src={book.image}
                  alt={book.title}
                />

                <div className="book-info">

                  <h2>
                    {book.title}
                  </h2>

                  <p>
                    Author:
                    {" "}
                    {book.author}
                  </p>

                  <p>
                    Category:
                    {" "}
                    {book.category}
                  </p>

                  <p>
                    Seller:
                    {" "}
                    {book.sellerName}
                  </p>

                  <p>
                    Contact:
                    {" "}
                    {book.contact}
                  </p>

                  <h3 className="book-price">

                    ₹ {book.price}

                  </h3>

                  <button
                    className="remove-btn"
                    onClick={() =>
                      removeFromWishlist(
                        book.id
                      )
                    }
                  >

                    ❌ Remove

                  </button>

                </div>

              </div>

            )
          )

        )}

      </div>

    </div>

  );

}

export default Wishlist;