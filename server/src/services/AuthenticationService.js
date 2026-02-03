const bcrypt = require('bcryptjs');
const Users = require('../db/UsersDb');
const {generateToken} = require('../Authentication/GenerateToken');
async function Login(req, res) {
    const { username, password } = req.body;
    console.log("Username:", username);
    console.log("Password:", password);
  
    const user = await Users.findOne({ username });
    
    if (!user) {
      console.log("User not found");
      return res.status(400).json({ message: "Invalid username or password!" });
    }
  
    const checkPassword = await bcrypt.compare(password, user.password);
    console.log("Password match:", checkPassword);
    
    if (!checkPassword) {
      console.log("Password mismatch");
      return res.status(400).json({ message: "Invalid username or password!" });
    }
  
    const token = generateToken(user);
    console.log("Generated token:", token);
  
    // Trả về token cho client
    return res.json({ token });
  };
async function getUsers(req,res){
  const users = await Users.find();
  return res.status(200).json({users})
}

  
module.exports = {Login,getUsers};