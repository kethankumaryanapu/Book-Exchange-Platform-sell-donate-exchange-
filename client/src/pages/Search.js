import React, {
  useEffect,
  useState,
} from "react";

import axios from "axios";

import BookCard
from "../components/BookCard";

function Search() {

  const [books, setBooks] =
    useState([]);

  const [search, setSearch] =
    useState("");

  const [category, setCategory] =
    useState("All");

  useEffect(() => {

    fetchBooks();

  }, []);

  /* FETCH BOOKS */

  const fetchBooks = async () => {

    try {

      const response =
        await axios.get(
          "http://localhost:5000/books"
        );

        setBooks(

          response.data.filter(

            (book) => book.status !== "Sold"

          )

        );

    } catch (error) {

      console.log(error);

    }

  };

  /* FILTER BOOKS */

  const filteredBooks =
    books.filter((book) => {

      const matchesSearch =

        book.title
          .toLowerCase()
          .includes(
            search.toLowerCase()
          );

      const matchesCategory =

        category === "All" ||

        book.category === category;

      return (

        matchesSearch &&
        matchesCategory

      );

    });

  return (

    <div className="search-page">

      {/* TITLE */}

      <h1>
        Search Books
      </h1>

      {/* SEARCH BAR */}

      <div className="search-bar">

        <input
          type="text"
          placeholder="Search books..."
          value={search}
          onChange={(e) =>
            setSearch(e.target.value)
          }
        />

        <select
          value={category}
          onChange={(e) =>
            setCategory(e.target.value)
          }
        >

          <option value="All">
            All Categories
          </option>

          <option value="Engineering">
            Engineering
          </option>

          <option value="Medical">
            Medical
          </option>

          <option value="Degree">
            Degree
          </option>

          <option value="Intermediate">
            Intermediate
          </option>

          <option value="Competative Exams">
            Competative Exams
          </option>

        </select>

      </div>

      {/* BOOKS */}

      <div className="books-grid">

        {filteredBooks.length > 0 ? (

          filteredBooks.map((book) => (

            <BookCard
              key={book.id}
              book={book}
            />

          ))

        ) : (

          <h2>
            No Books Found
          </h2>

        )}

      </div>

    </div>

  );
}

export default Search;