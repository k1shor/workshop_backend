const mongoose = require('mongoose')

mongoose.connect(process.env.DB_ATLAS)
    .then(() => {
        console.log("DATABASE CONNECTED SUCCESSFULLY")
    })
    .catch(error => {
        console.log(error)
    })