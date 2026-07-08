import React, { useState } from "react";

import axios from "axios";

import { Link } from "react-router-dom";

function Register() {

  const [name, setName] =
    useState("");

  const [email, setEmail] =
    useState("");

  const [password, setPassword] =
    useState("");

  /* REGISTER FUNCTION */

  const handleRegister = async (e) => {

    e.preventDefault();

    try {

      const response =
        await axios.post(
          "http://localhost:5000/register",
          {
            name,
            email,
            password,
          }
        );

      alert(response.data);

      if (
        response.data ===
        "User Registered Successfully"
      ) {

        window.location.href =
          "/login";

      }

    } catch (error) {

      console.log(error);

      alert(
        "Registration Failed"
      );

    }

  };

  return (

    <div className="form-page">

      <div className="form-container">

        <h1>
          Register
        </h1>

        <form
          onSubmit={handleRegister}
        >

          <input
            type="text"
            placeholder="Enter Name"
            value={name}
            onChange={(e) =>
              setName(
                e.target.value
              )
            }
            required
          />

          <input
            type="email"
            placeholder="Enter Email"
            value={email}
            onChange={(e) =>
              setEmail(
                e.target.value
              )
            }
            required
          />

          <input
            type="password"
            placeholder="Enter Password"
            value={password}
            onChange={(e) =>
              setPassword(
                e.target.value
              )
            }
            required
          />

          <button type="submit">

            Register

          </button>

        </form>

        <p
          style={{
            marginTop: "20px",
            textAlign: "center",
          }}
        >

          Already have an account?

          <Link to="/login">

            Login

          </Link>

        </p>

      </div>

    </div>

  );

}

export default Register;