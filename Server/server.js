const express = require("express");
const session = require("express-session");

const cookieParser = require("cookie-parser");

const cors = require("cors");

// Import Routes

const authRoute = require("./routes/auth");

const dashboardRoute = require("./routes/dashboard");

const app = express();

//Middleware

app.use(express.json());
app.use(cookieParser());
app.use(
  cors({
    origin: "http://localhost:3000",
    credentials: true,
  })
);
app.use(
  session({
    secret: "my_secret_key",
    resave: false,
    saveUninitialized: false,
    cookie: { secure: false },
  })
);

// Routes

app.use("/", authRoute);
app.use("/dashboard", dashboardRoute);

app.listen(5000, () => {
  console.log("Server Running on http://localhost:5000");
});
