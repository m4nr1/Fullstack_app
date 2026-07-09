const express = require('express');
const dotenv = require('dotenv').config();
const errorHandler = require('./middleware/errorHandler');
const cors = require('cors');
const connectDB = require('./connection/dbConnection');
connectDB();
const app = express();

/*app.get("/api/contact/", (req, res)=>{
    //res.send("<h1>Get all contacts</h1>")
    res.json({message: "Get all contacts"});
    res.status(200).json({message: "Get all contacts"});
})*/






app.use(cors());
app.use(express.json());
app.use('/api/contacts/', require('./routes/contactRoutes'));
app.use(errorHandler)

const port = process.env.port || 3000;

app.listen(port, () => {
    console.log(`Server running on port ${port}`)
})