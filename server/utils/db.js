const mongoose = require("mongoose");

const URI = "mongodb://127.0.0.1:27017/";

const connectDb = async () => {
  try {
    await mongoose.connect(URI);
    console.log("Database Connected");
  } catch (error) {
    console.error("Database Connection failed");
    process.exit(0);
  }
};

module.exports = connectDb;
