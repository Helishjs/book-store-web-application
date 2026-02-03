const {Login,getUsers} = require('../services/AuthenticationService');
class LoginController {
    async index(req, res) {
        try{
            await Login(req,res);
        }catch(error){
            console.log(error)
        }
    }
}

class GetUsersController {
    async index(req,res){
        try{
            await getUsers(req,res);
        }catch(err){
            console.log(err)
        }
    }
}
module.exports ={
    LoginController: new LoginController(),
    GetUsersController: new GetUsersController(),
}

