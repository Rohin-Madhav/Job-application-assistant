require("dotenv").config();
const express = require('express')
const cors = require('cors')
const connectDB = require('./config/db')

const app = express()

connectDB()

const PORT = process.env.PORT || 5000

app.use(express.json())
app.use(express.urlencoded({extended:true}))
app.use(cors())

const jaaRoutes = require('./routes/jaaRoutes')

app.use("/api",jaaRoutes)

app.listen(PORT,()=>{
    console.log(`Port is running in ${PORT}`);
    
})