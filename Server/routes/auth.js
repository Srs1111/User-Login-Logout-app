const express = require("express");
const bcrypt = require("bcrypt");
const db = require("../db");

const router = express.Router();

// Register new user

router.post("/register", (req, res) => {
  const { email, password } = req.body;

  //Using Hash for password

  bcrypt.hash(password, 10, (err, hash) => {
    if (err) return res.status(500).json({ error: "hash failed" });

    db.run(
      "INSERT INTO users(email, password) VALUES (?, ?)",
      [email, hash],
      (err) => {
        if (err) return res.status(400).json({ erroe: "User already exits" });
        res.json({ message: "User Registerd Successfully" });
      }
    );
  });
});

// User Login

router.post("/login", (req, res) => {
  const { email, password } = req.body;

  db.get("SELECT * FROM users WHERE email = ?", [email], (err, user) => {
    if (!user) return res.status(401).json({ error: "User Not Found" });

    bcrypt.compare(password, user.password, (err, match) => {
      if (!match) return res.status(401).json({ error: "Invalid Password" });

      req.session.user = { id: user.id, email: user.email };
      res.json({ message: "Login successful" });
    });
  });
});

//User Logout

router.post("/logout", (req, res) => {
  req.session.destroy((err) => {
    if (err) {
      res.status(500).json({ error: "Logout failed" });
    }
  });
  res.clearCookie("connect.sid");
  res.json({ message: "Logout Successfully" });
});

module.exports = router;
