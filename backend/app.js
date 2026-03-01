const express = require('express');
const cors = require('cors');
const { connectDB } = require('./db');
const routes  = require('./routes/movieRoutes');

const app = express();
//Connect database
connectDB();

//Middleware
app.use(cors())
app.use(express.json())
app.use(express.urlencoded({extended: true}))

app.use('/movies', routes)

app.listen(4000, () =>{
    console.log("Server Running")
})

