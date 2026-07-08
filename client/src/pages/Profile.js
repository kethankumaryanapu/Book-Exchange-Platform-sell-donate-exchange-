import React, {
  useEffect,
  useState,
} from "react";

import axios from "axios";

import {
  Link,
} from "react-router-dom";

function Profile() {

  const [myBooks, setMyBooks] =
    useState([]);

  useEffect(() => {

    fetchMyBooks();

  }, []);

  /* FETCH ONLY MY BOOKS */

  const fetchMyBooks = async () => {

    try {

      const response =
        await axios.get(
          "http://localhost:5000/books"
        );

      const userEmail =
        localStorage.getItem(
          "userEmail"
        );

      const filteredBooks =
        response.data.filter(
          (book) =>
            book.sellerEmail ===
            userEmail
        );

      setMyBooks(
        filteredBooks
      );

    } catch (error) {

      console.log(error);

    }

  };

  /* DELETE BOOK */

  const deleteBook = async (
    id
  ) => {

    const confirmDelete =
      window.confirm(
        "Are you sure you want to delete this book?"
      );

    if (!confirmDelete) {

      return;

    }

    try {

      await axios.delete(
        `http://localhost:5000/delete-book/${id}`
      );

      alert(
        "Book Deleted Successfully"
      );

      fetchMyBooks();

    } catch (error) {

      console.log(error);

      alert(
        "Delete Failed"
      );

    }

  };

  /* MARK BOOK AS SOLD */

  const markAsSold = async (
    id
  ) => {

    try {

      await axios.put(
        `http://localhost:5000/mark-sold/${id}`
      );

      alert(
        "Book marked as Sold"
      );

      fetchMyBooks();

    } catch (error) {

      console.log(error);

      alert(
        "Failed to update status"
      );

    }

  };

  return (

    <div className="home-container">

      <center>

        <h1 className="section-title">

          My Uploaded Books

          ({myBooks.length})

        </h1>

      </center>

      <div style={{ marginBottom: "50px" }}></div>

      <div className="books-grid">

        {myBooks.length === 0 ? (

          <div
            style={{
              width: "100%",
              textAlign: "center",
              marginTop: "50px",
            }}
          >

            <h2>

              📚 No Books Uploaded Yet

            </h2>

          </div>

        ) : (

          myBooks.map((book) => (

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

                <h3 className="book-price">

                  ₹ {book.price}

                </h3>

                <div className="book-type">

                  {book.type}

                </div>

                <p
                  style={{
                    fontWeight: "bold",
                    color:
                      book.status === "Sold"
                        ? "red"
                        : "green",
                  }}
                >

                  Status: {book.status}

                </p>

                <div className="card-buttons">

                  <Link
                    to="/details"
                    state={{ book }}
                  >

                    <button>

                      View Details

                    </button>

                  </Link>

                  {book.status !== "Sold" ? (

                    <button
                      onClick={() =>
                        markAsSold(book.id)
                      }
                      style={{
                        backgroundColor: "#ff9800",
                        color: "white",
                        marginTop: "10px",
                      }}
                    >

                      Mark as Sold

                    </button>

                  ) : (

                    <button
                      disabled
                      style={{
                        backgroundColor: "gray",
                        color: "white",
                        marginTop: "10px",
                        cursor: "not-allowed",
                      }}
                    >

                      ✔ Sold

                    </button>

                  )}

                  <button
                    className="delete-btn"
                    onClick={() =>
                      deleteBook(book.id)
                    }
                  >

                    Delete Book

                  </button>

                </div>

              </div>

            </div>

          ))

        )}

      </div>

    </div>

  );

}

export default Profile;