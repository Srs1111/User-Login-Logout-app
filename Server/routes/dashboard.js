const express = require("express");

const authMiddleware = require("../middleware/middleware");

const router = express.Router();

router.get("/", authMiddleware, (req, res) => {
  res.json({ message: `Welcome ${req.session.user.email}` });
});

module.exports = router;
