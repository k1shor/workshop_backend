const mongoose = require('mongoose')

const taskSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
        trim: true
    },
    status: {
        type: String,
        default: "PENDING"
    }
}, {timestamps: true})

// _id : type: ObjectId, 24bit hex string, managed by mongoDB
// {timestamps: true} : createdAt, updatedAt

module.exports = mongoose.model("Task", taskSchema)