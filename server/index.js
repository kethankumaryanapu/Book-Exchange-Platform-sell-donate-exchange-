const express = require("express");

const cors = require("cors");

const mysql = require("mysql2");

const bcrypt = require("bcryptjs");

const app = express();

/* MIDDLEWARE */

app.use(cors());

app.use(express.json({ limit: "50mb" }));
app.use(express.urlencoded({ limit: "50mb", extended: true }));

/* MYSQL CONNECTION */

const db = mysql.createConnection({

  host: "localhost",

  user: "root",

  password: "Kethan@45",

  database: "bookexchange",

});

/* CONNECT DATABASE */

db.connect((err) => {

  if (err) {

    console.log("Database Connection Failed");
    console.log(err);

  } else {

    console.log("MySQL Connected Successfully");

  }

});

/* TEST ROUTE */

app.get("/", (req, res) => {

  res.send(
    "Backend + MySQL Connected"
  );

});

/* REGISTER API */

app.post(
  "/register",

  async (req, res) => {

    const {
      name,
      email,
      password,
    } = req.body;

    try {

      const hashedPassword =
        await bcrypt.hash(
          password,
          10
        );

      const sql =
        "INSERT INTO users (name, email, password) VALUES (?, ?, ?)";

      db.query(

        sql,

        [
          name,
          email,
          hashedPassword,
        ],

        (err, result) => {

          if (err) {

            console.log(err);

            res.send(
              "Registration Failed"
            );

          } else {

            res.send(
              "User Registered Successfully"
            );

          }

        }

      );

    } catch (error) {

      console.log(error);

    }

  }
);

/* LOGIN API */

app.post(
  "/login",

  (req, res) => {

    const {
      email,
      password,
    } = req.body;

    const sql =
      "SELECT * FROM users WHERE email = ?";

    db.query(

      sql,

      [email],

      async (err, result) => {

        if (err) {

          console.log(err);

          res.send(
            "Login Failed"
          );

        } else {

          if (
            result.length === 0
          ) {

            res.send(
              "User Not Found"
            );

          } else {

            const user =
              result[0];

            const isMatch =
              await bcrypt.compare(
                password,
                user.password
              );

            if (isMatch) {

              res.send(
                "Login Successful"
              );

            } else {

              res.send(
                "Invalid Password"
              );

            }

          }

        }

      }

    );

  }
);

/* UPLOAD BOOK API */

app.post(
  "/upload-book",

  (req, res) => {

    const {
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
  sellerEmail,
} = req.body;

   const sql =
"INSERT INTO books (title, author, category, price, mrp, bookcondition, wantedBook,image, sellerName, contact, address, type, sellerEmail) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)";
    db.query(

      sql,

    [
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
  sellerEmail,
  "Available",
],
      (err, result) => {

        if (err) {

          console.log(err);

          res.send(
            "Book Upload Failed"
          );

        } else {

          res.send(
            "Book Uploaded Successfully"
          );

        }

      }

    );

  }
);

/* FETCH BOOKS API */

app.get(
  "/books",

  (req, res) => {

    const sql =
      "SELECT * FROM books";

    db.query(

      sql,

      (err, result) => {

        if (err) {

          console.log(err);

          res.send(
            "Failed to Fetch Books"
          );

        } else {

          res.json(result);

        }

      }

    );

  }
);

/* DELETE BOOK API */

app.delete(
  "/delete-book/:id",

  (req, res) => {

    const id =
      req.params.id;

    const sql =
      "DELETE FROM books WHERE id = ?";

    db.query(

      sql,

      [id],

      (err, result) => {

        if (err) {

          console.log(err);

          res.send(
            "Delete Failed"
          );

        } else {

          res.send(
            "Book Deleted Successfully"
          );

        }

      }

    );

  }
);

/* MARK BOOK AS SOLD */

app.put(
  "/mark-sold/:id",

  (req, res) => {

    const id = req.params.id;

    const sql =
      "UPDATE books SET status='Sold' WHERE id=?";

    db.query(

      sql,

      [id],

      (err) => {

        if (err) {

          console.log(err);

          res.send("Failed");

        } else {

          res.send("Book marked as Sold");

        }

      }

    );

  }

);  

/* ADMIN STATS API */

app.get("/admin/stats", (req, res) => {

const sql = `     SELECT
      COUNT(*) AS totalBooks,
      SUM(CASE WHEN type='Sale' THEN 1 ELSE 0 END) AS saleBooks,
      SUM(CASE WHEN type='Donation' THEN 1 ELSE 0 END) AS donationBooks,
      SUM(CASE WHEN type='Exchange' THEN 1 ELSE 0 END) AS exchangeBooks
    FROM books
  `;

db.query(sql, (err, result) => {

```
if (err) {

  console.log(err);
  res.send("Failed");

} else {

  res.json(result[0]);

}
```

});

});


/* ADMIN ALL BOOKS API */

app.get("/admin/books", (req, res) => {

const sql = "SELECT * FROM books";

db.query(sql, (err, result) => {

```
if (err) {

  console.log(err);
  res.send("Failed");

} else {

  res.json(result);

}
```

});

});



/* DASHBOARD STATS API */

app.get("/dashboard-stats", (req, res) => {

  const booksQuery = `
    SELECT
      COUNT(*) AS totalBooks,
      SUM(CASE WHEN type='Sell' THEN 1 ELSE 0 END) AS saleBooks,
      SUM(CASE WHEN type='Donate' THEN 1 ELSE 0 END) AS donationBooks,
      SUM(CASE WHEN type='Exchange' THEN 1 ELSE 0 END) AS exchangeBooks
    FROM books
  `;

  db.query(booksQuery, (err, booksResult) => {

    if (err) {

      console.log(err);
      return res.send("Error");

    }

    db.query(
      "SELECT COUNT(*) AS totalUsers FROM users",
      (err2, usersResult) => {

        if (err2) {

          console.log(err2);
          return res.send("Error");

        }

        res.json({

          totalUsers:
            usersResult[0].totalUsers,

          totalBooks:
            booksResult[0].totalBooks,

          saleBooks:
            booksResult[0].saleBooks || 0,

          donationBooks:
            booksResult[0].donationBooks || 0,

          exchangeBooks:
            booksResult[0].exchangeBooks || 0,

        });

      }
    );

  });

});
/* SERVER */

app.listen(5000, () => {

  console.log(
    "Server running on port 5000"
  );

});