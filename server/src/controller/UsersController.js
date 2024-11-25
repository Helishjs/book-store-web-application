const express = require('express');
const {Registered, getUser,getUserById, updateUser,deleteUser} = require('../services/UsersService');

class RegisteredController {
    async index(req, res) {
        try {
           await Registered(req,res);
        } catch (error) {
            console.error(error);
            return res.status(500).json({ message: 'An error occurred', error });
        }
    }
}

class GetUserController{
    async index(req,res){
        try{
            await getUser(req,res);
        }catch(error){
            return res.status(500).json({message: "cannot found user"});
        }
    }
}
class GetUserByIdController{
    async index(req,res){
        try{
            await getUserById(req,res);
        }catch(error){
            return res.status(500).json({message: "cannot found user"});
        }
    }
}
class UpdateUserController{
    async index(req,res){
        try{
           const userupdate= await updateUser(req);
            if(!userupdate){
                return res.status(400).json({message:"cannot update user!"});
            }
            return res.status(200).json({messenge:"User has update",user: userupdate});
        }catch(err){
            return res.status(400).json({err});
        }
    }
}

class DeleteUserController{
    async index(req,res){
        try{
            await deleteUser(req);
           return res.status(200).json({message: "User has deleted!"});
        }catch(err){
            return res.status(400).json({err: "User not found"});
        }
    }
}

module.exports ={
    RegisteredController: new RegisteredController(),
    GetUserController: new GetUserController(),
    GetUserByIdController: new GetUserByIdController(),
    UpdateUserController:new UpdateUserController(),
    DeleteUserController: new DeleteUserController(),
};
