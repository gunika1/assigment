const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const path = require("path");
require("dotenv").config();


const authRoutes = require("./routes/authRoutes");
const leadRoutes = require("./routes/leadRoutes");
const userRoutes = require("./routes/userRoutes");



const app = express();




// Middleware

app.use(
  cors({
    origin:"http://localhost:5173",
    credentials:true
  })
);


app.use(express.json());





// Uploads Folder

app.use(
  "/uploads",
  express.static(
    path.join(__dirname,"uploads")
  )
);







// Test Route

app.get("/",(req,res)=>{

  res.json({

    success:true,

    message:"LeadFlow CRM API Running 🚀"

  });

});







// API Routes


app.use(
  "/api/auth",
  authRoutes
);



app.use(
  "/api/leads",
  leadRoutes
);



app.use(
  "/api/users",
  userRoutes
);









const PORT = process.env.PORT || 5000;





// MongoDB Connection


mongoose
.connect(process.env.MONGO_URI)
.then(()=>{


console.log("✅ MongoDB Connected");



app.listen(
PORT,
()=>{

console.log(
`🚀 Server Running on http://localhost:${PORT}`
);

}

);



})
.catch((err)=>{


console.log(
"❌ Database Error:",
err.message
);


process.exit(1);


});