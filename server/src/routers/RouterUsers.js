const express = require('express');
const router = express.Router();

const {LoginController, GetUsersController} = require('../controller/AuthenticationController');
const {GetUserController} = require('../controller/UsersController');
const {RegisteredController} = require('../controller/UsersController');
const {GetUserByIdController} = require('../controller/UsersController');
const {UpdateUserController} = require('../controller/UsersController');
const {DeleteUserController} = require('../controller/UsersController');
const { authenticationToken } = require('../Authentication/GenerateToken');

//AUTHENTICATIONCONTROLLER
router.post('/login',LoginController.index);
router.get('/users',authenticationToken,GetUsersController.index);

//USERSCONTROLLER
router.get('/',GetUserController.index);
router.post('/registered', RegisteredController.index);
router.get("/:id",GetUserByIdController.index);
router.put("/:id",UpdateUserController.index);
router.delete('/:id',DeleteUserController.index);
module.exports = router;