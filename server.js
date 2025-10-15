require("dotenv").config();
const express = require("express");
const app = express();

const port = process.env.PORT || 5000;
app.use(express.json());
//db connection
require("./Connections/db");

//importing Routes
const bookRoutes = require("./Routes/bookRoutes");
const userRoutes = require("./Routes/userRoutes");

//Routes
app.use("/api/books", bookRoutes);
app.use("/api/users", userRoutes);

//website port
app.listen(port, () => {
  console.log(`The Website is listening at ${port}`);
});
