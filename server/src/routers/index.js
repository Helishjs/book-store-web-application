const loginRouter = require('./RouterUsers');
const registeredRouter = require('./RouterUsers');
const getUserRouter = require('./RouterUsers');
const getUserById = require('./RouterUsers');
const updateUser = require('./RouterUsers');
const deleteUser = require('./RouterUsers');
function route(app) {
    app.use('/auth', loginRouter);
    app.use('/users', registeredRouter);
    app.use("/users",getUserRouter);
    app.use("/users",getUserById);
    app.use('/users',updateUser);
    app.use('/users',deleteUser);
}

module.exports = route;
