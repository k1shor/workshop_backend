// importing dependencies
const express = require('express')
require('dotenv').config()
require('./dbConnection')
const TaskRoutes = require('./TaskRoutes')

const cors = require('cors')

// creating instance of express app
const app = express()

// middleware
app.use(express.json())
app.use(cors())

// defining port
const port = process.env.PORT || 5000

// configuring endpoints/routes
app.get('/', (request, response) => {
    response.send({message: "HELLO WORLD"})
})

app.use(TaskRoutes)

// request -> data from frontend/user
// response -> data to the frontend/user from the server

// starting server
app.listen(port, () =>{
    console.log("APP STARTED SUCCESSFULLY")
})