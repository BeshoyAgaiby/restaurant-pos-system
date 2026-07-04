const catchError=(fun)=>{
    return (req,res,next)=>{
        fun(req,res,next).catch((err)=>{
            next({message:err.message || "internal server error",})
        })

    }
}
export default catchError;