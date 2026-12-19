require('dotenv').config()
const express=require('express')
const server=express()
const port=process.env.port||2000
require('./config/db')



server.get('/',(req,res)=>{
  res.json({Message:"Hi, this is the server"})
})

server.listen(port,()=>{
  console.log("The server is running successfuly on port=",port)
})