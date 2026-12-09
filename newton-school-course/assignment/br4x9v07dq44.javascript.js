// write your code here
const methodChecker = (req,res,next)=>{
    if(req.method==="POST"){
        res.status(200).json({ "message": "Data submitted successfully" })
    }else{
        res.status(405).json({ "error": "Method Not Allowed" })
    }
    next()
}
module.exports = { methodChecker };