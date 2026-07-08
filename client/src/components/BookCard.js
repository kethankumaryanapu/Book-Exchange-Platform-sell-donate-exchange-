import React from "react";

import {
  Link,
} from "react-router-dom";

function BookCard({ book }) {

  /* ADD TO WISHLIST */

  const addToWishlist = () => {

    const userEmail =
      localStorage.getItem(
        "userEmail"
      );

    let wishlist =
      JSON.parse(
        localStorage.getItem(
          `wishlist_${userEmail}`
        )
      ) || [];

    const alreadyExists =
      wishlist.find(
        (item) =>
          item.id === book.id
      );

    if (!alreadyExists) {

      wishlist.push(book);

      localStorage.setItem(
        `wishlist_${userEmail}`,
        JSON.stringify(wishlist)
      );

      alert(
        "Added to Wishlist ❤️"
      );

    } else {

      alert(
        "Book already in Wishlist"
      );

    }

  };

  return (

    <div className="book-card">

      <img
        src={book.image}
        alt={book.title}
      />

      <div className="book-info">

        <h2>
          {book.title}
        </h2>

        <h3 className="book-price">

          ₹ {book.price}

        </h3>

        <div className="book-type">

          {book.type}

        </div>

        <div className="card-buttons">

          {/* VIEW DETAILS */}

          <Link
            to="/details"
            state={{ book }}
          >

            <button>

              View Details

            </button>

          </Link>

          {/* ADD TO WISHLIST */}

          <button
            className="wishlist-btn"
            onClick={addToWishlist}
          >

            ❤️ Wishlist

          </button>

        </div>

      </div>

    </div>

  );

}

export default BookCard;