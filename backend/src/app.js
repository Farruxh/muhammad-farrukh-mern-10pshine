import express from "express"
import cookieParser from "cookie-parser"
import pinoHttp from "pino-http"
import logger from "./utilities/logger.js"

const app = express()

app.use(express.json({limit: "20kb"}))
app.use(express.urlencoded({extended: true, limit: "20kb"}))
app.use(cookieParser())
app.use(pinoHttp({ logger }))

import userRouter from "./routes/user.routes.js"
import notesRouter from "./routes/notes.routes.js"


app.use("/api/v1/users", userRouter)
app.use("/api/v1/notes", notesRouter)


export {app}