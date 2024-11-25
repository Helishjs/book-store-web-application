const jwt = require('jsonwebtoken');
const path = require('path');


const jwtsecretkey = "2lbkXVHPnZnVVSpeUG6uvvXtV4YXEKjbtoy1FIbvnFsgfS7+Pyxlqh/uXi0Y3els";
const  generateToken=(user)=>{
    const header = {
        alg: "HS256",
        typ:'JWT'
    };
    const payload = {
        userId: user.id,
        username: user.username,
        email: user.email,
        iat: Math.floor(Date.now()/1000),
        exp:Math.floor(Date.now()/1000) + (60*60)
    }
    const token = jwt.sign(payload,jwtsecretkey,{
        algorithm:"HS256",
        header: header,
    });
    return token;
};
const authenticationToken = (req,res) =>{
    const authHeader = req.header['authorization'];
    const token = authHeader && authHeader.split(' ')[1];
    if(!token){
        res.status(401).json({messenger: "Token hasn't provided!"});
    }
    try{
        const verifyed = jwt.verify(token);
        req.user = verifyed;
    }catch(err){
        res.status(500).json({messenger: "token is invalid"});
    }
}
module.exports = {generateToken,authenticationToken};