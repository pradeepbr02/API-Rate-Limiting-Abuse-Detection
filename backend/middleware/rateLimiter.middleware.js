import redisClient from "../utils/redisClient.js";


const RATE_LIMIT = 10 //max requests per given window

const WINDOW_SIZE = 60 //seconds

export const rateLimitter = async(req , res , next)=>{
    try{
    const userId = req.user
    const key = `rate:${userId}`

    const currentCount = await redisClient.get(key)

    if(currentCount && currentCount >=RATE_LIMIT){

        const ttl = await redisClient.ttl(key)
        return res.status(429).json({message : "Too many requests", retryAfter: ttl})
    }

    

    if(!currentCount){
        await redisClient.expire(key , WINDOW_SIZE)
    }
    else{
        redisClient.incr(key)
    }
    next()
}
catch(error){
    console.log(error)

    return res.status(500).json({message : "Internal server error"})
}

}