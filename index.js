require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const authRoute = require("./routes/authRoute")

const app = express();
const port = process.env.PORT
const MONGO_URI = process.env.MONGO_URI

app.use(express.json());

app.use("/api/auth", authRoute);

mongoose
  .connect(MONGO_URI)
  .then(() => {
    console.log("MongoDB connected");
    app.listen(port, () =>
      console.log(`Server running on port ${port}`)
    );
  })
  .catch((err) => {
    console.error("MongoDB connection error:", err);
  });
