import React, { useState } from "react";

import axios from "axios";

import { Link } from "react-router-dom";

function Login() {

  const [email, setEmail] =
    useState("");

  const [password, setPassword] =
    useState("");

  /* LOGIN FUNCTION */

  const handleLogin = async (e) => {

    e.preventDefault();

    try {

      const response =
        await axios.post(
          "http://localhost:5000/login",
          {
            email,
            password,
          }
        );

      if (
        response.data ===
        "Login Successful"
      ) {

        alert(
          "Login Successful"
        );

        /* SAVE LOGIN STATUS */

        localStorage.setItem(
          "isLoggedIn",
          "true"
        );

        /* SAVE USER EMAIL */

        localStorage.setItem(
          "userEmail",
          email
        );

        /* REDIRECT */

        window.location.href =
          "/home";

      } else {

        alert(
          response.data
        );

      }

    } catch (error) {

      console.log(error);

      alert(
        "Login Failed"
      );

    }

  };

  return (

    <div className="form-page">

      <div className="form-container">

        <h1>
          Login
        </h1>

        <form
          onSubmit={handleLogin}
        >

          <input
            type="email"
            placeholder="Enter Email"
            value={email}
            onChange={(e) =>
              setEmail(e.target.value)
            }
            required
          />

          <input
            type="password"
            placeholder="Enter Password"
            value={password}
            onChange={(e) =>
              setPassword(e.target.value)
            }
            required
          />

          <button type="submit">

            Login

          </button>

        </form>

        <p
          style={{
            marginTop: "20px",
            textAlign: "center",
          }}
        >

          New User?

          <Link to="/register">

            Register

          </Link>

        </p>

      </div>

    </div>

  );
}

export default Login;