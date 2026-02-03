const mongoose = require("mongoose");
const { Schema } = mongoose;

// Định nghĩa Schema người dùng
const UserSchema = new Schema({
  username: {
    type: String,
    required: [true, "username is required"],
    minlength: [4, "username must be at least 4 characters long"],
  },
  password: {
    type: String,
    required: [true, "password is required"],
    minlength: [4, "password must be at least 4 characters long"],
  },
  email: { 
    type: String, 
    required: [true, "email is required"],
    // match: [/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/, "email is invalid"],
  },
  role: { type: String, default: "user", enum: ["user", "admin"] },
  issueAt: {type: Date,default: Date.now()}
});


// Tạo model từ Schema
const Users = mongoose.model("User", UserSchema);

module.exports = Users;
