import { app } from "./app.js"
import connectDB from "./db.js"
import logger from "./utilities/logger.js"


connectDB()
.then( () => {
    app.on("error" , () => {
        logger.error({error} , "Not able to talk to DB")
        throw error
    })
    
    app.listen(process.env.PORT || 3000 , () => {
        logger.info({ PORT : process.env.PORT} , "Server is running")
    })
  
}
)
.catch((err) => {
    logger.error({err} , "MongoDb connection Failed !!! ")
})