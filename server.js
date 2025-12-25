const express = require('express')
const app = express ()
const mongoose = require('mongoose')
require('dotenv').config()

app.use(express.json())

mongoose.connect(process.env.DB_URL)
const db = mongoose.connection
db.on('error', (err)=> console.error(err))
db.once('open', ()=> console.log('Connected to database'))

const usersRoute = require('./routes/Users')
app.use('/Users', usersRoute) 

const port = process.env.PORT || 3000
app.listen(port, ()=>{
    console.log(`Server is running on port:${port}`)
})