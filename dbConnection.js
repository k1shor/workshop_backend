const mongoose = require('mongoose')

mongoose.connect(process.env.MONGO_URI)
    .then(() => {
        console.log("DATABASE CONNECTED SUCCESSFULLY")
    })
    .catch(error => {
        console.log(error)
    })
