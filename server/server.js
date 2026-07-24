const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const path = require("path");
require("dotenv").config();

const authRoutes = require("./routes/authRoutes");
const leadRoutes = require("./routes/leadRoutes");
const userRoutes = require("./routes/userRoutes");

const app = express();


// =======================
// MIDDLEWARE
// =======================

app.use(
  cors({
    origin: true,
    credentials: true,
  })
);

app.use(express.json());


// =======================
// UPLOADS FOLDER
// =======================

app.use(
  "/uploads",
  express.static(
    path.join(__dirname, "uploads")
  )
);


// =======================
// TEST ROUTE
// =======================

app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "LeadFlow CRM API Running 🚀",
  });
});


// =======================
// API ROUTES
// =======================

app.use(
  "/api/auth",
  authRoutes
);

app.use(
  "/api/leads",
  leadRoutes
);

app.use(
  "/api/users",
  userRoutes
);


// =======================
// PORT
// =======================

const PORT = process.env.PORT || 5000;


// =======================
// MONGODB CONNECTION
// =======================

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {

    console.log("✅ MongoDB Connected");


    app.listen(
      PORT,
      () => {
        console.log(
          `🚀 Server Running on PORT ${PORT}`
        );
      }
    );

  })
  .catch((err) => {

    console.log(
      "❌ Database Error:",
      err.message
    );

    process.exit(1);

  });