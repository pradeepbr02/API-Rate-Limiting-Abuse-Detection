import redisClient from "../utils/redisClient";

const MAX_WINDOW = 60*1000
const MAX_REQUESTS = 10

export const slidingWindow = async(req , res)=>{
    try{
    const reqId = req.user 
    const key = `rate:${reqId}`
    
    const now = Date.now()

    const windowStart = now - MAX_WINDOW

    await redisClient.zAdd(key , [{score: now , value: toString(now)}]) //ZSets are sorted sets , they sort the sets based on score value

    await redisClient.zRemRangeByScore(key , 0 , windowStart)

    const reqCount = redisClient.zCard(key)

    if(reqCount > MAX_REQUESTS){
        return res.status(429).json({message : "Too many requests"})
    }

    await redisClient.expire(key , Math.ceil(MAX_WINDOW/1000))
    next()
}
    catch(err){
        console.log(err)
        return res.status(500).json({message : "Internal Server Error"})
    }
}