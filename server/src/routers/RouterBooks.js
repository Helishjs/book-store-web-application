const express = require('express');
const router = express.Router();

const {CreateBookController,GetBooksController, UpdateBookController, GetBookByIdController, DeleteBookController} = require('../controller/LibraryBooksController');
const { SetYourBooksController, UpdateYourBooksController, DeleteYourBookController } = require('../controller/YourBookController');
const { authenticationToken } = require('../Authentication/GenerateToken');
const {GetYourBooksController} = require('../controller/YourBookController');
// router.get("/",GetBookController.index);
router.get("/",GetBooksController.index);
router.get("/:_id",GetBookByIdController.index)
router.post("/",authenticationToken,CreateBookController.index);
router.put("/users/books/:_id",authenticationToken,UpdateBookController.index);
router.delete("/:_id",authenticationToken,DeleteBookController.index);


router.post("/purchased",authenticationToken,SetYourBooksController.index);
router.get('/books/bookhouse',authenticationToken,GetYourBooksController.index);
router.put("/books/:_id",authenticationToken,UpdateYourBooksController.index);
router.delete("/books/:_id",authenticationToken,DeleteYourBookController.index);

module.exports = router;