export const validate=(schema)=>{
return (req,res,next)=>{
     console.log(req.body);

    let {error} =schema.validate({...req.body,...req.params,...req.query},{abortEarly:false});
    if(error){
        return res.status(400).json({message:"Validation error", details:error.details.map(d => d.message)});
    }
    next();
}
};
