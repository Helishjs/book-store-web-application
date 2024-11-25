const bcrypt = require('bcryptjs');
const Users = require('../db/UsersDb');
const passwordEncoder = async(password) =>{
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password,salt);
    return hashedPassword;
};

const createDefaultUser = async() =>{
    try{
        const isAdmin = await Users.findOne({role: "admin"});
        if(isAdmin){
            console.log("Admin has alreadly been created!");
            return;
        }
        const password = await passwordEncoder("admin");
        const admin = new Users({
            username: "admin",
            password: password,
            role: "admin"
        })
        await admin.save();
        console.log("Create admin successfully!")
    }catch(err){
        console.log("Error: ",err);
    }
}
module.exports = {passwordEncoder,createDefaultUser};