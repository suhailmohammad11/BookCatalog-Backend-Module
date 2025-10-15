const mongoose = require("mongoose");

mongoose
  .connect("mongodb://localhost:27017/Books_Catalog")
  .then(() => {
    console.log("Connection Established");
  })
  .catch((err) => {
    console.log(`Error while establishing connection: ${err}`);
  });
