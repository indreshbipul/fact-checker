import { db } from "../app.js"
import claimsTabel from "../db/schema.js";
import generateToken from "../utils/tokenGen.js"

const betaAgent = async(question,fact,result,userToken)=>{
    const [verdict, reasoning] = result.split(",");
    if(verdict === "Error"){
        return 1
    }
    try{
        const update = await db.insert(claimsTabel).values({
            userToken,
            subject : question,
            claim : question,
            verdict,
            source : fact,
            reasoning,
        })
        if(!update){
            return 0
        }
        return 1
    }
    catch(err){
        console.log(err)
        return 0
    }
}

export default betaAgent