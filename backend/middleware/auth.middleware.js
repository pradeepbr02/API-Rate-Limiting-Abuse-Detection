import jwt from 'jsonwebtoken'

export const protect = (req , res , next)=>{
    if(!req.headers?.authorizaton  && req.headers.authorizaton.startswith('Bearer') ){
        return res.status(404).json({message : "Token not found"})
    }
    try{
    let token ;

    if(req.headers.authorizaton && req.headers.authorizaton.startswith('Bearer')){
        token = req.headers.authorizaton.split(' ')[1]
        const decoded =  jwt.verify(token , process.env.JWT_SECRET_KEY)
        req.user = decoded.id
        next()
    }
    }
    catch(error){
        console.log(error)
        return res.status(500).json({message : "Internal Server error"})
    }
}