import ratelimit from "../config/upstash.js";

const rateLimiter = async (req, res, next)=>{

    try{
        const {success} = await ratelimit.limit("My-limit-id"); // we have to add authentication

        if(!success)
        {
            return res.status(429).json({message : "Too many requests please try again"});
        }

        next(); // allow to perform next req
    }
    catch(err)
    {
        console.log("rate limit error : " + err);
        next(err);
    }

}

export default rateLimiter;