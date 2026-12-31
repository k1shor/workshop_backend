const router = require('express').Router()
const TaskModel = require('./TasksModel')

router.get('/hi', (req, res) => {
    res.send("HELLO FROM SERVER")
})
// CREATE
router.post('/addtask', (req, res) => {
    TaskModel.create({
        title: req.body.title
    })
        .then(newTask => {
            if (!newTask) {
                return res.send({ error: "Something went wrong.." })
            }
            res.send({ message: "Task added successfully", task: newTask })
        })
        .catch(error => res.send({ error: "SOmething went wrong" }))
})

// READ
router.get('/tasks', async (req, res) => {
    let tasks = await TaskModel.find()
    if (!tasks) {
        return res.send({ error: "Something went wrong.." })
    }
    res.send({ tasks: tasks })
})

router.get('/task/:id', async (req, res) => {
    let task = await TaskModel.findById(req.params.id)
    if (!task) {
        return res.send({ error: "Something went wrong.." })
    }
    res.send({ task: task })
})


// UPDATE

router.put('/update/:id', async (req, res) => {
    let task = await TaskModel.findByIdAndUpdate(req.params.id, {
        title: req.body.title,
        status: req.body.status
    }, { new: true })
    if (!task) {
        return res.send({ error: "Something went wrong.." })
    }
    res.send({ task: task })
})

// DELETE
router.delete('/delete/:id', (req, res)=>{
    TaskModel.findByIdAndDelete(req.params.id)
    .then(deletedTask => {
        if(!deletedTask){
            return res.json({error:"Task not found"})
        }
        res.json({message:"Task deleted successfully", task: deletedTask})
    })
    .catch(error => res.json({error:"Something went wrong"}))
})


module.exports = router
