import express from 'express'
import dotenv from 'dotenv'  
import mongoose from 'mongoose'   

import chatbotRoutes from './routes/chatbot.route.js'       


const app = express()
dotenv.config()

const port = process.env.PORT || 3000

// Middleware
app.use(express.json())
app.use(express.urlencoded({ extended: true }))

// CORS middleware
app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', '*')
  res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE')
  res.header('Access-Control-Allow-Headers', 'Content-Type')
  next()
})

//Database Code
mongoose.connect(process.env.MONGODB_URL)
.then(() => {
  console.log("✓ Connected to MongoDB")
})
.catch((error) => {
  console.log("⚠ MongoDB Connection Error:")
  console.log("  → IP may not be whitelisted in Atlas, or MongoDB is not running locally")
  console.log("  → The API will still work, but messages won't persist in database")
  console.log("")
})



//Defining Routes
app.use("/bot/v1/", chatbotRoutes)



app.listen(port, () => {
  console.log(`server is Running on port ${port}`)
})


