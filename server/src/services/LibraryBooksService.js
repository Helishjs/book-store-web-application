const Books = require("../db/BooksDb");
const mongoose =  require("mongoose");

const createBook = async(req,res) =>{
    const data = req.body;
    const book = new Books(data);
    await book.save();
    return res.status(200).json({messenge:"create successfully!",book: book});
}

const getBook = async(req,res) =>{
    const {name} = req.body;
    const book =await Books.findOne({name: name});
    return res.status(200).json({book});
}
const getBookById = async(req,res) =>{
    const {_id} = req.params;
    const book =await Books.findById(_id);
    return res.status(200).json(book);
}
const getBooks = async(req,res) =>{
    const book =await Books.find();
    return res.status(200).json({book});
}
const deleteBook = async(req,res)=>{
    const {_id} = req.params;
    const result = await Books.findByIdAndDelete(_id);
    if(result.deletedCount ===0){
        throw new("Id invalid")
    }
    return res.status(200).json("book has deleted!");
};

const updateBook = async(req,res) =>{
    try{
        const {_id} = req.params;
        const data = req.body;
    const updatebook =await Books.findByIdAndUpdate(_id,data,{new: true, runValidators: true});
    return res.status(200).json({updatebook})
    }catch(err){
        return res.status(500).json({messenge: "Có lỗi khi updatebook bên server"})
    }

}

module.exports = {createBook,getBook,deleteBook,getBooks,updateBook,getBookById};