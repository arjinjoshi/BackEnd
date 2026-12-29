const mongoose = require("mongoose");

async function connectDB() {
  await mongoose.connect(
    "mongodb+srv://iamarjin00_db_user:YOUR_PASSWORD@cluster0.kru8oid.mongodb.net/notePractice"
  );
  console.log("Connected to DB");
}

module.exports = connectDB;
