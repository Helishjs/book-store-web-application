const {Login} = require('../services/AuthenticationService');
class LoginController {
    async index(req, res) {
        try{
            await Login(req,res);
        }catch(error){
            console.log(error)
        }
    }
}
module.exports ={
    LoginController: new LoginController(),
}

