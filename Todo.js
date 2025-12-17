    const express = require("express");
    const app = express();
    const crypto = require("crypto")
    app.use(express.json());

    const tasks = [
        {
            id: crypto.randomUUID(),
            title: "Meet friends",
            description: "Meet Vashu and Pibbu at C7",
            completed: true
        },
        {
            id : crypto.randomUUID(),
            title: "Dentist appointment",
            description: "Routine checkup at the dentist's",
            completed: false
        },
        {
            id: crypto.randomUUID(),
            title: "Hit the gym",
            description: "Its the chest day",
            completed: false
        }
    ]

    app.get("/todos", function(req, res){
        res.status(200).json({
            tasks
        })
    })

    app.get("/todos/:id", function(req, res){
        const task = tasks.find(t => t.id === req.params.id)
        if(!task) return res.status(404).json({ message: "task not found" })
        res.json({
            task
        })
    })

    app.post("/todos", function(req, res){
       const { title, description } = req.body;
       if(!title || !description){
        return res.status(400).json({ message: "title and description required"});
       }

       const newTask = {
        id: crypto.randomUUID(),
        title,
        description,
        completed: false
       };

       tasks.push(newTask);
       res.status(201).json({ task: newTask})
    })

    app.put("/todos/:id", function(req, res){
        const id = req.params.id;
        const { title, description, completed } = req.body;

        const task = tasks.find(t => t.id === id);
        if(!task){
            return res.status(404).json({ message: "Task not found" });
        }

        if(title !== undefined) task.title = title;
        if(description !== undefined) task.description = description;
        if(completed !== undefined) task.completed = completed;

        res.json(task);
    })

    app.delete("/todos/:id", function(req, res){
        const id = req.params.id;
        const index = tasks.findIndex(t => t.id === id);

        if(index === -1){
            res.status(404).json({ message: "Task not found" });
        }

        const deletedTask = tasks.splice(index, 1)[0];
        return res.json(deletedTask);
    });

    app.listen(3000, () => console.log("server is running on 3000"))