import { v4 } from "uuid";

const generateToken = ()=>{
    const token = v4()
    return token
}

export default generateToken