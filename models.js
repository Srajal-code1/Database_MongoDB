const mongoose = require("mongoose");

mongoose.connect("mongodb+srv://srajalasthana78_db_user:7D7ZGMA4czKeQ9KK@100xapps.0wtdocr.mongodb.net/todo");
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

const userModel = mongoose.model("users", userShema);
const todoModel = mongoose.model("todos", TodoSchema);

module.exports = {
    userModel : userModel,
    todoModel : todoModel
}