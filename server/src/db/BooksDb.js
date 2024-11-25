const mongoose = require("mongoose");
const { Schema } = mongoose;

// Định nghĩa Schema người dùng
const BookSchema = new Schema({
  author: { type: String}, 
  content: { type: String}, 
  genre: { type: String},  
  imageUrl: { type: String},   
  name: { type: String},
  title: { type: String},
  publicationDate: { type: Date},
});


// Tạo model từ Schema
const Books = mongoose.model("Books", BookSchema);

module.exports = Books;
