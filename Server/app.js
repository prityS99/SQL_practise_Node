require("dotenv").config();
const express = require("express");
const sequelize=require('./app/config/dbcon')
require('./app/models/index')



const app = express();

app.use(express.json());



const ProductRoute=require('./app/route/productRoute')
app.use(ProductRoute)

const UserRoute=require('./app/route/userRoute')
app.use(UserRoute)

const port = 3004;

sequelize.authenticate()
  .then(() => {
    console.log("Database connected");
    app.listen(port, () => console.log(`Server running on port ${port}`));
  })
  .catch(err => console.error(" DB connection error:", err));