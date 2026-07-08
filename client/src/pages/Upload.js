import React, {
  useState,
} from "react";

import axios from "axios";

function Upload() {

  const [title, setTitle] =
    useState("");

  const [author, setAuthor] =
    useState("");

  const [category, setCategory] =
    useState("");

  const [price, setPrice] =
    useState("");

  const [MRP, setMrp] =
  useState("");
  
  const [image, setImage] =
    useState("");

    const handleImage = (
  e
) => {

  const file =
    e.target.files[0];

  const reader =
    new FileReader();

  reader.readAsDataURL(
    file
  );

  reader.onload = () => {

    setImage(
      reader.result
    );

  };

};

  const [sellerName,
    setSellerName] =
    useState("");

  const [contact,
    setContact] =
    useState("");

  const [address,
    setAddress] =
    useState("");

  const [type, setType] =
    useState("");

  const [wantedBook,
  setWantedBook] =
  useState("");

    const [bookcondition,
  setBookCondition] =
  useState("");



  /* UPLOAD FUNCTION */

  const handleUpload =
    async (e) => {

    e.preventDefault();

    try {

      const response =
        await axios.post(
          "http://localhost:5000/upload-book",
          {
  title,
  author,
  category,
  price,
  MRP,
  bookcondition,
  wantedBook,
  image,
  sellerName,
  contact,
  address,
  type,

  sellerEmail:
    localStorage.getItem(
      "userEmail"
    ),
}
        );

      alert(response.data);

    } catch (error) {

      console.log(error);

      alert("Upload Failed");

    }
  };

  return (

    <div className="upload-page">

      <div className="upload-container">

        <h1>
          Upload Book
        </h1>

        <form
          className="upload-form"
          onSubmit={handleUpload}
        >

          <input
            type="text"
            placeholder="Book Title"
            value={title}
            onChange={(e) =>
              setTitle(
                e.target.value
              )
            }
            required
          />

          <input
            type="text"
            placeholder="Author Name"
            value={author}
            onChange={(e) =>
              setAuthor(
                e.target.value
              )
            }
            required
          />

            <select
  value={category}
  onChange={(e) =>
    setCategory(e.target.value)
  }
  required
>

  <option value="">
    Select Category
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

  <option value="Competitive Exams">
    Competitive Exams
  </option>

</select>

         {type === "Sell" && (

  <input
    type="text"
    placeholder="Selling Price"
    value={price}
    onChange={(e) =>
      setPrice(e.target.value)
    }
  />

)}

 {type === "Sell" && (

  <input
    type="text"
    placeholder="MRP"
    value={MRP}
    onChange={(e) =>
      setMrp(e.target.value)
    }
  />

)}

         <input
  type="file"
  accept="image/*"
  onChange={handleImage}
/>

          <input
            type="text"
            placeholder="Seller Name"
            value={sellerName}
            onChange={(e) =>
              setSellerName(
                e.target.value
              )
            }
            required
          />

          <input
            type="text"
            placeholder="Contact Number"
            value={contact}
            onChange={(e) =>
              setContact(
                e.target.value
              )
            }
            required
          />

          <input
            type="text"
          placeholder="Address"
          value={address}
          onChange={(e) =>
          setAddress(
          e.target.value
          )
        }
        required
      />



          <select
            value={type}
            onChange={(e) =>
              setType(
                e.target.value
              )
            }
            required
          >

    

            <option value="">
              Select Type
            </option>

            <option value="Sell">
              Sell
            </option>

            <option value="Donate">
              Donate
            </option>

            <option value="Exchange">
              Exchange
            </option>

            </select>
                    {type === "Exchange" && (

  <input
    type="text"
    placeholder="Book Wanted For Exchange"
    value={wantedBook}
    onChange={(e) =>
      setWantedBook(
        e.target.value
      )
    }
    required
  />

)}




            <select
  value={bookcondition}
  onChange={(e) =>
    setBookCondition(
      e.target.value
    )
  }
  required
>

  <option value="">
    Select Book Condition
  </option>

  <option value="Excellent">
    Excellent
  </option>

  <option value="Good">
    Good
  </option>

  <option value="Average">
    Average
  </option>

  <option value="Poor">
    Poor
  </option>

</select>
          <button type="submit">

            Upload Book

          </button>

        </form>

      </div>

    </div>

  );
}

export default Upload;