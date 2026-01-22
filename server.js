require("dotenv").config();
const express = require("express");
const cors = require("cors");
const connectDB = require("./db/connect"); // SAME FILE NAME, new contents

const app = express();
const PORT = process.env.PORT || 3000;

// ------------------------
// Middleware
// ------------------------
app.use(cors());
app.use(express.json());

// ------------------------
// Routes
// ------------------------
app.use("/", require("./routes"));

// ------------------------
// DB & Server
// ------------------------
connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`MongoDB Atlas connected. Server running on port ${PORT}`);
  });
});
