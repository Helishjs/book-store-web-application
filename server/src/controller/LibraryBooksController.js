const { createBook,getBook, deleteBook, getBooks, updateBook, getBookById } = require("../services/LibraryBooksService") ;

class CreateBookController{
    async index(req,res){
        try{
            await createBook(req,res);
            console.log("created book");
        }catch(err){
            res.status(400).json({err})
        }
    }
};
class GetBookController{
    async index(req,res){
        try{
            await getBook(req,res);
        }catch(err){
            res.status(400).json({err})
        }
    }
};
class GetBookByIdController{
    async index(req,res){
        try{
            await getBookById(req,res);
        }catch(err){
            res.status(400).json({err})
        }
    }
};
class GetBooksController{
    async index(req,res){
        try{
            await getBooks(req,res);
        }catch(err){
            res.status(400).json({err})
        }
    }
};
class DeleteBookController{
    async index(req,res){
        try{
            await deleteBook(req,res);
        }catch(err){
            res.status(400).json({err})
        }
    }
};
class UpdateBookController{
    async index(req,res){
        try{
            await updateBook(req,res);
        }catch(err){
            res.status(400).json({err})
        }
    }
};
module.exports = {
    CreateBookController: new CreateBookController(),
    GetBookController: new GetBookController(),
    GetBooksController: new GetBooksController(),
    DeleteBookController: new DeleteBookController(),
    UpdateBookController: new UpdateBookController(),
    GetBookByIdController: new GetBookByIdController(),
}
