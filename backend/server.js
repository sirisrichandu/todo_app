const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const Task = require("./models/Task");

const app = express();

app.use(cors());
app.use(express.json());

mongoose.connect("mongodb://127.0.0.1:27017/todoDB")
.then(()=>{
   console.log("MongoDB connected");
})
.catch((err)=>{
   console.log(err);
});

app.get("/",(req,res)=>{
   res.send("Backend running 🚀");
});

app.post("/addTask", async(req,res)=>{

   try{

      const newTask = new Task({
         text:req.body.text
      });

      await newTask.save();

      res.json(newTask);

   }
   catch(error){
      console.log(error); // important
      res.status(500).json(error);
   }

});
app.get("/getTasks", async(req,res)=>{

   try{

      const tasks = await Task.find();

      res.json(tasks);

   }
   catch(error){

      res.status(500).json(error);

   }

});
app.delete("/deleteTask/:id", async(req,res)=>{

   try{

      await Task.findByIdAndDelete(
         req.params.id
      );

      res.json("Task deleted");

   }
   catch(error){

      res.status(500).json(error);

   }

});
app.put("/toggleTask/:id", async(req,res)=>{

   try{

      const task = await Task.findById(
         req.params.id
      );

      task.completed =
      !task.completed;

      await task.save();

      res.json(task);

   }
   catch(error){

      res.status(500).json(error);

   }

});
app.put("/editTask/:id", async(req,res)=>{

   try{

      const updatedTask =
      await Task.findByIdAndUpdate(

         req.params.id,

         {
            text:req.body.text
         },

         {new:true}

      );

      res.json(updatedTask);

   }
   catch(error){

      res.status(500).json(error);

   }

});
app.listen(5000,()=>{
   console.log("Server started on port 5000");
});