
require('dotenv').config();
const express = require("express");
const app = express();
const PORT = process.env.PORT;
const cors = require("cors");


app.use(cors({
  origin: true, // ✅ allow all origins
  credentials: true
}));

const db = require("./database.config");

// Middleware to read JSON & form data
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

//required modules import 
const adminRoute = require("./Routes/Admin");
const UserRoute = require("./Routes/User");

//apis
app.use("/admin", adminRoute);
app.use("/user", UserRoute);
app.use("/products", adminRoute);
app.use("/all",UserRoute);






// Start server
app.listen(PORT, () => {
  console.log(`Server started on http://localhost:${PORT}`);
});
