const mongoose = require("mongoose");
const { Schema } = mongoose;

// Định nghĩa Schema người dùng
const BookSchema = new Schema({
  author: { type: String ,required:true}, 
  content: { type: String,required:true}, 
  genre: { type: String,required:true},  
  imageUrl: { type: String,required:true},   
  name: { type: String,required:true},
  title: { type: String,required:true},
  issuAt:{type:Date},
  show:{type:Boolean,default:true},
  softDelete:{type:Boolean,default:false},
  deleteAt:{type:Date,default:null},
});


// Tạo model từ Schema
const Books = mongoose.model("Books", BookSchema);

module.exports = Books;
