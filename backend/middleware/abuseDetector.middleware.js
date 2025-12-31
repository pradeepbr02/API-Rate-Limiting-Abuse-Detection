import redisClient from "../utils/redisClient.js"
export const abuseDetect = async(req , res , next)=>{
    const BURST_WINDOW = 2
    const MAX_BURST_REQUESTS = 5
    const BLOCK_DURATION =60

    
        const reqId = req.user 

        const abuseKey = `abuse:${reqId}`
        const blocKey = `blocked:${reqId}`
        const now = Date.now()

        const isBlocked = await redisClient.get(blocKey)
        if(isBlocked) return res.status(403).json({message: "User is temporarily blocked"})
        
        const timeStamps = await redisClient.lRange(abuseKey, 0 , -1)
        const recentRequests = timeStamps.filter((ts)=>ts-now<=BURST_WINDOW*1000)

        recentRequests.push(now)

        await redisClient.del(abuseKey)

        if(recentRequests.length > 0){
            await redisClient.rpush(abuseKey , recentRequests)
            await redisClient.expire(abuseKey , BURST_WINDOW)
        }

        if(recentRequests.length > MAX_BURST_REQUESTS){
            await redisClient.set(abuseKey , '1',{
                EX : BLOCK_DURATION
            } )
    
        }
        return res.status(403).json({
            message : "Abusive Behaviour detected , user temporarily blocked"
        })
    next()

}
