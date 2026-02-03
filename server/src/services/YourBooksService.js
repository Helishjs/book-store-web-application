const YourBooks = require('../db/YourBooksDb')

const setYourBook = async(req,res) =>{
    const {bookId} = req.body;
    const userId = req.user.userId;
    const findbookId =await YourBooks.findOne({userId,bookId})
    if(findbookId){
        return res.status(400).json({messenger: "You have alreadly been purchased"})
    }
    const newYourBook = new YourBooks({
        userId,
        bookId,
        status: "purchased",
        show: true,
        deleteAt: null
    });
    await newYourBook.save();
    return res.status(201).json({messenger: "Book purchaseed successfully1", data: newYourBook})

}
const getYourBooks = async(req,res) =>{
    const userId = req.user.userId;
    const book =await YourBooks.find({userId});
    return res.status(200).json({book});
}
const updateYourBooks = async(req,res) =>{
    const {_id} = req.params;
    const updateData = req.body;

    const updateBook =await YourBooks.findOneAndUpdate(
        {bookId: _id},
        {$set: updateData},
        {new: true}
    )
    return res.status(200).json({updateBook});
}
const deleteYourBook = async(req,res) =>{
    const {_id} = req.params;
    try{
        await YourBooks.deleteOne({bookId: _id});
        return res.status(200).json({messenge: "Yourbook has deleted!"})
    }catch(err){
        return res.status(400).json({messenge: "Cant delete YourBooks",err:err});
    }
}
module.exports = {setYourBook,getYourBooks,updateYourBooks,deleteYourBook};