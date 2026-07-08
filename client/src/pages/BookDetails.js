import React from "react";

import {
  useLocation,
} from "react-router-dom";

function BookDetails() {

  const location =
    useLocation();

  const { book } =
    location.state || {};

    console.log("BOOK DATA:", book);

  /* IF BOOK NOT FOUND */

  if (!book) {

    return (

      <h2
        style={{
          textAlign: "center",
          marginTop: "50px",
        }}
      >

        No Book Found

      </h2>

    );

  }

  return (

    <div className="details-page">

      <div className="details-card">

        {/* BOOK IMAGE */}

        <img
          src={book.image}
          alt={book.title}
          className="details-image"
        />

        {/* BOOK DETAILS */}

        <div className="details-info">

          <h1>
            {book.title}
          </h1>

          <h3>

            Author:
            {" "}
            {book.author}

          </h3>

 {book.type === "Sell" && (

  <>

    <h3>

      MRP:

      <span
        style={{
          color: "red",
          marginLeft: "10px",
        }}
      >

        ₹ {book.mrp}

      </span>

    </h3>

    <h2>

      Selling Price:

      ₹ {book.price}

    </h2>

  </>

)}

          <p>

            <strong>
              Category:
            </strong>

            {" "}
            {book.category}

          </p>

          <p>

            <strong>
              Seller:
            </strong>

            {" "}
            {book.sellerName}

          </p>

          <p>

            <strong>
              Contact:
            </strong>

            {" "}
            {book.contact}

          </p>


          <p>
           <b>Address:</b> {book.address}
          </p>
          
          <p>

  <strong>
    Type:
  </strong>

  {" "}
  {book.type}

</p>

{book.type === "Exchange" && (

  <p>

    <strong>
      Exchange Required:
    </strong>

    {" "}
    {book.wantedBook}

  </p>

)}

{/* WHATSAPP BUTTON */}

          {/* WHATSAPP BUTTON */}

          <a
            href={`https://wa.me/91${book.contact}`}
            target="_blank"
            rel="noreferrer"
          >

            <button
              className="contact-btn"
            >

              💬 WhatsApp Seller

            </button>

          </a>

        </div>

      </div>

    </div>

  );

}

export default BookDetails;