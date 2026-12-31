const mongoose = require('mongoose')

mongoose.connect("mongodb://192.168.55.11:27017/workshop")
    .then(() => {
        console.log("DATABASE CONNECTED SUCCESSFULLY")
    })
    .catch(error => {
        console.log(error)
    })
