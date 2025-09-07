import express from "express";  
import mongoose from 'mongoose' 
import dotenv from 'dotenv' 
import cors from 'cors' 
import routes from './Routes/route.mjs' 

const app = express()  
dotenv.config() 
app.use(cors()) 

const port = process.env.PORT  

main().catch(err => console.log(err)); 

async function main() { 

    await mongoose.connect(process.env.MONGO_URI) 

    console.log('Connected to MongoDB') 

} 

app.use('/', routes)  
app.listen(port, () => {  
console.log(`Example app listening on port ${port}`)
}) 