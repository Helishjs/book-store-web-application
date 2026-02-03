const loginRouter = require('./RouterUsers');
const registeredRouter = require('./RouterUsers');
const getUserRouter = require('./RouterUsers');
const getUserById = require('./RouterUsers');
const updateUser = require('./RouterUsers');
const deleteUser = require('./RouterUsers');
const getUsersRouter = require('./RouterUsers');

const createBookRouter = require('./RouterBooks');
const getBookRouter = require('./RouterBooks');
const getBooksRouter = require('./RouterBooks');
const setYourBookRouter = require('./RouterBooks');
const getYourBooksRouter = require('./RouterBooks');
const updateYourBoookRouter = require('./RouterBooks');
const deleteYourBookRouter = require('./RouterBooks');
const updateBookRouter = require('./RouterBooks');
const getBookByIdRouter = require('./RouterBooks')
const deleteBookRouter = require('./RouterBooks')
function route(app) {
    app.use('/auth',getYourBooksRouter)
    app.use('/auth',updateYourBoookRouter);
    app.use('/auth',deleteYourBookRouter)
    app.use('/user/books',setYourBookRouter);


    app.use('/auth', loginRouter);
    app.use('/auth',getUsersRouter);
    app.use('/users', registeredRouter);
    app.use("/users",getUserRouter);
    app.use("/users",getUserById);
    app.use('/users',updateUser);
    app.use('/users',deleteUser);

    app.use('/auth/books',createBookRouter);
    // app.use('/books',getBookRouter);
    app.use('/books',getBooksRouter);
    app.use('/books',getBookByIdRouter);
    app.use('/auth',updateBookRouter)
    app.use('/books',deleteBookRouter)

}

module.exports = route;
