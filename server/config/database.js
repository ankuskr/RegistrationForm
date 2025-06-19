require("dotenv").config();
const mongoose = require("mongoose");

exports.connect = () => {
  mongoose
    .connect(process.env.MONGO_URL)
    .then(() => console.log("MongoDB Connected Successfully..."))
    .catch((err) => {
      console.log("MongoDB Error: ");
      console.error(err);
    });
};
