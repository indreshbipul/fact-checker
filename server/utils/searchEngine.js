import{ tavily } from "@tavily/core";
const searchEngine = async(topic)=>{
    const tvly = tavily({ apiKey: process.env.tvly_API_KEY });
    const response = await tvly.search(topic);
    return `${response.results[1].content} + ${response.results[0].content} `
}

export default searchEngine