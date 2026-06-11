const mongoose = require('mongoose')

mongoose.connect("mongodb+srv://pink:gulabi@cluster0.ofr98q0.mongodb.net/")

const todoSchema = new mongoose.Schema({ title: String, description: String, completed: Boolean})

const todo = mongoose.model('todo', todoSchema)

module.exports = {
    todo
}