
require('dotenv').config()
const express = require('express')
const mongoose = require('mongoose')
const cors = require('cors')

const authRoutes = require('./routes/auth')
const leadRoutes = require('./routes/leads')
const dashboardRoutes = require('./routes/dashboard')

const app = express()
app.use(cors())
app.use(express.json())

app.use('/auth', authRoutes)
app.use('/leads', leadRoutes)
app.use('/dashboard', dashboardRoutes)

mongoose.connect(process.env.MONGO_URI)
.then(()=>{
 console.log("MongoDB connected")
 app.listen(process.env.PORT || 5000, ()=>{
   console.log("Server running on http://localhost:5000")
 })
})
.catch(err=>console.log(err))
