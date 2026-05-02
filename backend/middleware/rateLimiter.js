import ratelimit from "../config/upstash.config.js";

const rateLimiter = async (req,res,next) => {

  try {
    //in case there is authintication you put the user id instead of the my_limit_key
    // or the ip address so the limitation will be limited per user
    const {success} = await ratelimit.limit("my_limit_key")

    if(!success){
        return res.status(429).json({message:"Too many requests, Please try again later"})


    }
    next()
    
  } catch (error) {
    console.error("rate limit error" , error)
    next(error);
    
  }

    
}


export default rateLimiter;