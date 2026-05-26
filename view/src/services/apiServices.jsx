const searchService = async(data)=>{
    try{
        const response = await fetch('http://localhost:3000/api/search',{
            method : "POST",
            headers : {
                "Content-Type": "application/json"
            },
            body  : JSON.stringify(data)
        })
        const res = await response.json()
        return {res, status : response.status}
    }
    catch(err){
        throw err
    }
}

const historyService = async(token)=>{
    try{
        const response = await fetch('http://localhost:3000/api/history',{
            method : "POST",
            headers : {
                "Content-Type": "application/json"
            },
            body  : JSON.stringify({userToken : token})
        })
        const res = await response.json()
        return {res, status : response.status}
    }
    catch(err){
        throw err
    }
}

export {historyService,searchService}