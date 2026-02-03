const mongoose = require('mongoose');
const {createDefaultUser} = require('../Authentication/SecurityConfig');
const ConnectDb = async() =>{
    try{
        await mongoose.connect('mongodb://localhost:27017/identity',{
            // useNewUrlParser: true,
            // useUnifiedTopology: true,
        });
        console.log("connect successfully");
        await createDefaultUser();
    }catch(err){
        console.log("error",err);
    }
}
module.exports = ConnectDb;