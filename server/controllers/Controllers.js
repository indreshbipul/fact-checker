import alphaAgent from "../agents/alpha.js"
import betaAgent from "../agents/beta.js"
import { db } from "../app.js"
import claimsTable from "../db/schema.js"
import { eq, and } from "drizzle-orm"

const user_request = async(req,res,next)=>{
    try{
        const {question,userToken} = req.body || ""
        if(!question){
            return res.status(404).json({message : "Question Not Found"})
        }
        const db_check = await db.select().from(claimsTable).where(eq(claimsTable.claim,question))
        if (db_check.length > 0) {
            const claim = db_check[0];
            return res.status(200).json({
                message: "success",
                data: `${claim.verdict}, ${claim.reasoning}`,
            });
        }
        const response = await alphaAgent(question)
        if(!response){
            return res.status(404).json({message : "bad request"})
        }
        const db_update = await betaAgent(question,response.search,response.result,userToken)
        if(db_update !== 1){
            return res.status(500).json({message : "Something went wrong"})
        }
        return res.status(200).json({message : "sucess", data : response.result})
    }
    catch(err){
        console.log("---",err)
        return res.status(500).json({message : "Something went wrong"})
    }
}


const getHistory = async(req,res)=>{
    try{
        const {userToken} = req.body || ""
        if(!userToken){
            return res.status(404).json({message : "null"})
        }
        const history = await db.select().from(claimsTable).where(eq(claimsTable.userToken, userToken));
        if(!history){
            return res.status(404).json({message : "null"})
        }
        return res.status(200).json({message : "Sucess", data : history})
    }
    catch(err){
        console.log(err)
        return res.status(500).json({message : "Something went wrong"})
    }
}
export {user_request, getHistory}