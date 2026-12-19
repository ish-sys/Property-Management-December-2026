const mongoose=require('mongoose')
mongoose.connect(process.env.connectionString).then(()=>{
  console.log("The server is successfully connected to mongoDB")
}).catch((err)=>{
  console.log("MongoDB connection error",err)
})