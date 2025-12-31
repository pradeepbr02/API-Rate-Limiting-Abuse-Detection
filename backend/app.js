import express from 'express'
import redisRouter from './routes/redis.routes.js'
import { rateLimitter } from './middleware/rateLimiter.middleware.js'


const app = express()
app.use(express.json())


app.get('/health' , (req, res)=>{
    return res.status(200).json({message : "Health is fine"})
})

// app.use(rateLimitter)

app.use('/api/v1' , redisRouter)

export default app