//express importing

const express =  require('express');
const mongoose = require('mongoose');
// obj
const app = express();
app.use(express.json());//middleware

const cors=require('cors');
app.use(cors());

mongoose.connect('mongodb://localhost:27017/todo_database')
.then( () => console.log("connected"))
.catch( (err) =>console.log("err"))

const todoschema = new mongoose.Schema({
    title : String,
    description : String

})
const todoModel = mongoose.model('todo',todoschema)


//whenever i want to run post then this will run
app.post('/todo',async(req,res)=>{
    const {title,description} = req.body;

    try{
        const newtodo = new todoModel(({title,description}))
        await newtodo.save();
        res.status(200).json(newtodo);
    }
    catch{
        console.log("error")
        res.status(500);
    }


})

// app.get('/todo',(req,res)=>{
//     res.json(todo);
// })
app.get('/ToDo',async(req,res)=>{
    try{
        const todo= await todoModel.find()
        res.json(todo);
    }
    catch{
        console.log("error")
        res.status(500)

    }
})

app.put('/todo/:id', async(req,res)=>{
    const {title,description} = req.body
    const id = req.params.id
    try{
        const u_todo = await todoModel.findByIdAndUpdate(
            id,
            {title,description}
        )
        if(u_todo){
            res.json(u_todo)
        }
        else{
            res.status(404).json({message:"error"})
        }
    }
    catch{
        console.log("error")
        res.status(500)
    }
})

app.delete('/todo/:id',async(req,res)=>{
    try{
        const id=req.params.id;
        await todoModel.findByIdAndDelete(id);
        res.status(200).end()
    }
    catch{
        console.log("error")
        res.status(500)
    }
})

const port = 8000;
app.listen(port,()=>{
    console.log("port : "+port);
})



