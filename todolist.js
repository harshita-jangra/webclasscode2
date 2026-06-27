// const express = require("express");
// const app = express();
// const PORT = 4000;
// const path = require("path");
// const {v4 : uuidv4} = require("uuid")
// let TODOS = [];

// app.use(express.static(path.join(__dirname,"public")))
// app.use(express.json())

// app.get("/todo/all",(req,res)=>{
//     try{
//         res.status(200).json({todos:TODOS})
//     }
//    catch(error){
//     console.log(error);
//     res.status(500).json({message:error.message})
//    }
// })


// // app.get("/",(req,res)=>{
// //     res.send("server is live and working")
// // })

// app.post("/todo/create",(req,res)=>{
//     try{
//     const task = req.body.task;
//     const todo = {
//         id:uuidv4(),
//         task:task,
//         status:true,
//         createdAt: new Date().toLocaleDateString()
//     }
//     TODOS.unshift(todo);
//     res.status(201).json({message:"Todo Created",todos:TODOS})
// }
// catch (error){
//     console.log(error);
//     res.status(500).json({message:error.message})
// }
// })
// app.delete("/todo/:id/delete",(req,res)=>{
//     try{
//         const id = req.params.id;
//         TODOS = TODOS.filter((todo)=>{
//            return todo.id !== id;
//         })
//          res.status(204).json({message:"Todo Deleted",todos:TODOS})
//     }
//     catch(error){
//         console.log(error);
//         res.status(500).json({message:error.message})
//     }
   
// })

// app.listen(PORT,()=>{
//     console.log(`server is live at http://localhost:${PORT}`);
// })
const { create } = require("domain");
const express = require("express");
const app = express();
const PORT = 4000;
const path = require("path")
const { v4: uuidv4 } = require("uuid");
let TODOS = [];


app.use(express.static(path.join(__dirname,"public")))
app.use(express.json())



app.get("/", (req, res)=>{
    try{
        res.status(200).json({todos:TODOS})
    }
    catch(error){
        console.log(error);
        res.status(500).json({message:error.message})
    }
})


app.post("/todo/create", (req, res)=>{
    try{
    const task = req.body.task;
    const todo = {
        id:uuidv4(),
        task : task,
        status:true,
        createdAt:new Date().toLocaleDateString()
    }
    TODOS.unshift(todo);
    res.status(201).json({message:"Todo Created", todos:TODOS})
} catch (error){
console.log(error);
res.status(500).json({message:error.message})
} 
})



app.delete("/todo/:id/delete",(req,res)=>{
    try{
        const id = req.params.id;
        TODOS = TODOS.filter((todo) =>{
            return todo.id !== id;
        })
        res.status(200).json({message:"Todo Deleted" , todos:TODOS})
    }
    catch(error){
        console.log(error);
        res.status(500).json({message:error.message})

    }
})
app.put("/todo/:id/update",(req,res)=>{
    try{
        const id = req.params.id;
        TODOS = TODOS.map((todo)=>{
            if(todo.id === id){
                todo.status = !todo.status
            }
            return todo;
        })
        res.status(202).json({message:"Todo Updated",todos:TODOS})
    }
    catch(error){
        console.log(error);
        res.status(500).json({message:error.message})

    }
})
app.get("/todo/filter",(req,res)=>{
    try{
        const filter = req.query.filter;
        const todos = TODOS.filter((todo)=>{
            if(filter == "completed"){
                return todo.status==false;
            }
            return todo.status !=false;
        })
        

        }catch (error){
    }
})
app.listen(PORT,()=>{
    console.log(`server is live at http://localhost:${PORT}`);
})