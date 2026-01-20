import express from "express"
import dotenv from "dotenv"
import {port} from "./config/env.js"
import { validateEnv } from "./config/env.js";
import projectRoutes from "./routes/projectRoutes.js"
import { errorHandler } from "./middleware/errorHandler.js";

dotenv.config()


const app = express();

// Validate environment variables
validateEnv();

//Middleware
app.use(express.json({limit: "10mb"}))
app.use(express.urlencoded({limit :"10mb", extended: true}))


// Routes
app.get("/", (req, res)=> {
    res.send("Hello world")
})
app.use("/api/project", projectRoutes )

//Error handling
app.use(errorHandler)


app.listen(port, (req, res)=> {
    console.log(`Server is running on http://localhost:${port}`)
})