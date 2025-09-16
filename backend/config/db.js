
require("dotenv").config();
const mongoose = require("mongoose");

async function connectDB() {
  try {
    mongoose.connect(
        process.env.MONGODB_URI,
    );
    console.log("Mongodb connected succesfully ");
  } catch (error) {
    console.error("Db connection failed");
  }
}

module.exports = connectDB
