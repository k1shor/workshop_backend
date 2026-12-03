const mongoose = require('mongoose')

mongoose.connect(process.env.DB_LOCAL)
    .then(() => {
        console.log("DATABASE CONNECTED SUCCESSFULLY")
    })
    .catch(error => {
        console.log(error)
    })