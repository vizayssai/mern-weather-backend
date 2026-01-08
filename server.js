// const express = require("express")
// const cors = require("cors")
// require("dotenv").config();
// const app = express()
// const connectDB = require("./config/db");
// const weatherRoutes = require("./routes/weatherRoutes");
// //middlewaers

// app.use(cors())
// app.use(express.json())
// // DB Connection
// connectDB();
// // Routes
// app.use("/api", weatherRoutes);


// //TEST ROUTE
// app.get("/",(req,res)=>{
//     res.send("backend is running")

// }
// );
// const PORT = process.env.port||5000
// app.listen(PORT,()=>{
//     console.log(`server is running on the port ${PORT}`);
// });

const express = require("express");
const cors = require("cors");
require("dotenv").config();

const app = express();
const connectDB = require("./config/db");
const weatherRoutes = require("./routes/weatherRoutes");

// Middlewares
app.use(cors());
app.use(express.json());

// DB Connection
connectDB();

// Routes
app.use("/api", weatherRoutes);

// Test Route
app.get("/", (req, res) => {
  res.send("Backend is running 🚀");
});

// PORT (IMPORTANT FIX)
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
