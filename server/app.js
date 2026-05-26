import express from 'express';
import 'dotenv/config';
import cors from 'cors'
import { drizzle } from 'drizzle-orm/node-postgres';
import routes from './routers/routes.js';

export const db = drizzle(process.env.DATABASE_URL);
const app = express()
app.use(cors({
    origin: "http://localhost:5173",
}));
app.use(express.json())

app.get('/',(req,res)=>{
    return res.status(200).json({message : "Server Started"})
})
app.use('/api',routes)


app.listen(process.env.PORT, ()=>{
    console.log(`Server Started at Port ${process.env.port}`)
})