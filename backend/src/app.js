import express from "express"
import cookieParser from "cookie-parser"
import pinoHttp from "pino-http"
import logger from "./utilities/logger.js"
import cors from "cors"

const app = express()

app.use(cors({
    origin: "http://localhost:5173",
    methods: ["GET", "POST", "PUT", "DELETE", "PATCH"],
    credentials : true
}))
app.use(express.json()) //{limit: "20kb"}
app.use(express.urlencoded({extended: true}))
app.use(cookieParser())
app.use(pinoHttp({ logger }))

import userRouter from "./routes/user.routes.js"
import notesRouter from "./routes/notes.routes.js"


app.use("/api/v1/users", userRouter)
app.use("/api/v1/notes", notesRouter)

app.use((err, req, res, next) => {
    return res.status(err.statusCode).json({
      success: false,
      message: err.message,
      errors: err.errors || [],
    });
});


export {app}