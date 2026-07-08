import React, {
  useEffect,
  useState,
} from "react";



import axios from "axios";

import BookCard
from "../components/BookCard";

function Home() {

  const [books, setBooks] =
    useState([]);

  const [selectedCategory,
    setSelectedCategory] =
    useState("All");
  


    const [stats, setStats] =
  useState({
    totalUsers: 0,
    totalBooks: 0,
    saleBooks: 0,
    donationBooks: 0,
    exchangeBooks: 0,
  });

  useEffect(() => {

  const isLoggedIn =
    localStorage.getItem(
      "isLoggedIn"
    );

  if (!isLoggedIn) {

    window.location.href =
      "/login";

  }

  fetchBooks();
  fetchStats();

}, []);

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



  const fetchStats = async () => {

  try {

    const response =
      await axios.get(
        "http://localhost:5000/dashboard-stats"
      );

    setStats(response.data);

  } catch (error) {

    console.log(error);

  }

};

  /* CATEGORY FILTER */
const filteredBooks =
  selectedCategory === "All"

    ? books
        .sort((a, b) => b.id - a.id)
        .slice(0, 5)

    : books
        .filter(
          (book) =>
            book.category === selectedCategory
        )
        .sort((a, b) => b.id - a.id)
        .slice(0, 5);

  return (

    <>

      {/* HERO SECTION */}

      <div className="hero">

        <div className="hero-content">

          <h1>
            Book Exchange 
          </h1>

          <p>
            Helping students buy,
            sell and exchange books
            easily.
          </p>

          <button className="explore-btn">

            Explore Books

          </button>

        </div>

      </div>


      <div className="stats-container">

  <div className="stat-card">
    <div className="stat-icon">👥</div>
    <div className="stat-number">{stats.totalUsers}</div>
    <div className="stat-title">Total Users</div>
  </div>

  <div className="stat-card">
    <div className="stat-icon">📚</div>
    <div className="stat-number">{stats.totalBooks}</div>
    <div className="stat-title">Total Books</div>
  </div>

  <div className="stat-card">
    <div className="stat-icon">💰</div>
    <div className="stat-number">{stats.saleBooks}</div>
    <div className="stat-title">Number of Books for Sale</div>
  </div>

  <div className="stat-card">
    <div className="stat-icon">🎁</div>
    <div className="stat-number">{stats.donationBooks}</div>
    <div className="stat-title">Number of Books for Donation</div>
  </div>

 <div className="stat-card">
  <div className="stat-icon">🔄</div>
  <div className="stat-number">{stats.exchangeBooks}</div>
  <div className="stat-title">Number of Books for Exchange</div>
</div>

</div>


      {/* CATEGORY SECTION */}

      <div className="categories">

        <h2>
          Book Categories
        </h2>

        <div className="category-container">

          <div
            className="category-card"
            onClick={() =>
              setSelectedCategory(
                "All"
              )
            }
          >
            All Books
          </div>

          <div
            className="category-card"
            onClick={() =>
              setSelectedCategory(
                "Engineering"
              )
            }
          >
            Engineering
          </div>

          <div
            className="category-card"
            onClick={() =>
              setSelectedCategory(
                "Medical"
              )
            }
          >
            Medical
          </div>

          <div
            className="category-card"
            onClick={() =>
              setSelectedCategory(
                "Degree"
              )
            }
          >
            Degree
          </div>

          <div
            className="category-card"
            onClick={() =>
              setSelectedCategory(
                "Intermediate"
              )
            }
          >
            Intermediate
          </div>

          <div
            className="category-card"
            onClick={() =>
              setSelectedCategory(
                "Competitive Exams"
              )
            }
          >
            Competitive Exams
          </div>

        </div>

      </div>

      {/* AVAILABLE BOOKS */}

    <div className="home-container">

  <center>

    <h1 className="section-title">

      Recently Uploaded Books

    </h1>

  </center>

  <div style={{ marginBottom: "50px" }}></div>
  

  <div className="books-grid">

  {filteredBooks.map((book) => (

    <BookCard
      key={book.id}
      book={book}
    />

  ))}

</div>

          </div>


      <div style={{ height: "100px" }}></div>
      </>

  );

}

export default Home;