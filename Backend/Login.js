//express
const express =require('express');
const mongoose=require('mongoose')


//obj
const app=express();
app.use(express.json());

// let todo=[]
mongoose.connect('mongodb://localhost:27017')
.then(()=>console.log("connected"))
.catch(()=>console.log("Not connected"))
const todoschema=new mongoose.Schema({
    title:String,
    decription:String
})
const todoModel=mongoose.model('todo',todoschema)

app.post('/ToDo',async(req,res)=>{
    const {title,description}=req.body;
    try{
        const newtodo=new todoModel((title,description))
        await newtodo.save();
    }
    catch{
        console.log("error")
        res.status(500)

    }
    // const new_todo={
    //     id:todo.length+1,
    //     title,
    //     description
    // };
    // todo.push(new_todo)
    // console.log(todo);
    // res.status(200).json(new_todo);

})

app.get('/ToDo',(req,res)=>{
    res.json(todo);
})

const port=3000;
app.listen(port,()=>{
    console.log("port :"+port)
})