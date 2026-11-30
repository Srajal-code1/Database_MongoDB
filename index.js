const express = require("express");
const { authMiddleware } = require("./middleware");
const jwt = require("jsonwebtoken");
const { todoModel, userModel } = require("./models")    

const app = express(); 
app.use(express.json());

app.post("/signup", async(req, res) => {
    const username = req.body.username;
    const password = req.body.password; 

    //const existingUser = USERS.find(u => u.username === username);
    const existingUser = await userModel.findOne({
        username: username,
        password: password
    })
    if(existingUser) {
        res.status(403).json({
            message: "User wiht this username already exists"
        })
        return
    }
    const newUser = await userModel.create({
        username: username,
        password: password
    })
    res.json({
        id: newUser._id,
    })
})

app.post("/signin", async(req, res) => {
    const username = req.body.username;
    const password = req.body.password;

    const userExists = await userModel.findOne({
        username: username,
        password: password
    })

    if(!userExists) {
        res.status(403).json({
            message: "Incorrect Creadentials"
        })
        return
    }
    const token = jwt.sign({
        userId : userExists.id
    }, "secret123123")
    res.json({
        token
    })
})

app.post("/todo", authMiddleware, (req, res) => {    //create todo endpoint
    const userId = req.userId;
    const title = req.body.title;
    const description = req.body.description;
    TODOS.push({
        id: CURRENT_TODO_ID ++,
        title,
        description,
        userId: userId
    })
    res.json({
        message: "Todo created"
    })
})

app.delete("/todo/:todoId", authMiddleware, (req, res) => {
    const userId = req.userId;
    const todoId = parseInt(req.params.todoId);

    const doesUserOwnTodo = TODOS.find(t => t.userId === userId && t.id === todoId);

    if(doesUserOwnTodo) {
        TODOS = TODOS.filter(t => t.id !== todoId)
        res.json({
            message: "Deleted"
        })
    }
    else {
        res.status(411).json({
            message: "Either todo doesn't exists or this is not your todo"
        })
    }
})

app.get("/todos", authMiddleware, (req, res) => {   //get todo endpoint
    const userId = req.userId;
    const userTodos = TODOS.filter(t => t.userId === userId);
    res.json({
        todos: userTodos
    })
})


app.listen(3000);