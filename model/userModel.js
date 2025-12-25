const mongoose = require('mongoose')

const usersSchema = new mongoose.Schema({
    name: {
        type: String,
        minlength: 3,
        maxlength: 30,
        required: true
    },
    age: {
        type: Number,
        min: 1,
        max: 120,
        required: true
    },
    gender: {
        type: String
    }
})

module.exports = mongoose.model('Users', usersSchema) //"User" will be the name of the collection in mongodb.