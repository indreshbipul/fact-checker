import model from "../utils/model.js"
import searchEngine from '../utils/searchEngine.js'
const alphaAgent = async(question)=>{
    const search = await searchEngine(question)
    const quary = `
        question : ${question},
        fact : ${search}
    `
    const res = await model(quary)
    return {result : res, search : search}
}

export default alphaAgent