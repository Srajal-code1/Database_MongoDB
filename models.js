const mongoose = require("mongoose");

//mongoose Schema and model object

const userShema = mongoose.Schema({
    username: String,
    password: String        
});

const TodoSchema = mongoose.Schema({
    title: String,
    desription: String,
    userId: mongoose.Types.ObjectId
})

const userModel = mongoose.Model("users", userShema);
const todoModel = mongoose.Model("todos", TodoSchema);

module.exports = {
    userModel : userModel,
    todoModel : todoModel
}