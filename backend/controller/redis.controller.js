import redisClient from "../utils/redisClient.js"

export const test = async(req , res)=>{
    await redisClient.set("test" , "Hello Redis")
    const value = await redisClient.get("test")
    return res.status(200).json({message : `Value of test is ${value}`})
}