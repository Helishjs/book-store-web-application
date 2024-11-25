const Users = require('../db/UsersDb');
const {passwordEncoder} = require('../Authentication/SecurityConfig');
const mongoose = require('mongoose');

async function Registered(req,res) {
    const { username, password, email } = req.body;
    const hashedPassword =await passwordEncoder(password);

    const newUser = new Users({ username, password: hashedPassword, email });
    await newUser.save();
    return res.status(201).json({ message: 'User created successfully!', user: newUser });
    
};

async function getUser(req,res) {
    const {username} = req.body;
    const user = await Users.findOne({username});
    return res.status(203).json({user});
};

async function getUserById(req,res) {
    const {id} = req.params;
    const user = await Users.findById(id);
    return res.status(200).json({user});
    
};
async function updateUser(req){
    const {password, ...update} = req.body;
    if(password){
        update.password = await passwordEncoder(password);
    }
    const {id} = req.params;
    const user =await Users.findByIdAndUpdate(
        id,
        update,
        {new: true, runValidators: true}
    )
    return user;
}
async function deleteUser(req) {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
        throw new Error("Invalid ID format");
    }
    const result = await Users.deleteOne({ _id: id });
    if (result.deletedCount === 0) {
        throw new Error("User not found");
    }
}

  module.exports = {Registered,getUser,getUserById,updateUser,deleteUser };
  