
const { setYourBook, getYourBooks, updateYourBooks, deleteYourBook } = require("../services/YourBooksService");

class SetYourBooksController{
    async index(req,res){
        try{
            await setYourBook(req,res);
        }catch(err){
            return res.status(500).json({err: err})
        }
    }
}
class GetYourBooksController{
    async index(req,res){
        try{
            await getYourBooks(req,res);
        }catch(err){
            return res.status(500).json({err: err})
        }
    }
}
class UpdateYourBooksController{
    async index(req,res){
        try{
            await updateYourBooks(req,res);
        }catch(err){
            return res.status(500).json({err: err})
        }
    }
}
class DeleteYourBookController{
    async index(req,res){
        try{
            await deleteYourBook(req,res);
        }catch(err){
            return res.status(400).json({err: err});
        }
    }
}
module.exports = {
    SetYourBooksController: new SetYourBooksController(),
    GetYourBooksController: new GetYourBooksController(),
    UpdateYourBooksController: new UpdateYourBooksController(),
    DeleteYourBookController: new DeleteYourBookController(),
}