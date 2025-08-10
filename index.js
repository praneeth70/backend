import express from "express";
const app=express()
const port=4000
app.get('/',(req,res)=>{
  res.send('hellow world')
})
app.get('/name',(req,res)=>{
  res.send("praneeth")
})
app.listen(port,()=>{
console.log("listening")
})