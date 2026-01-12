import express from 'express';
import { urlencoded } from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import db from './utils/db.js';
import userRoutes from './routes/user.routes.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 4000;

app.use(express.json());
app.use(urlencoded({extended:true}));

app.use(cors({
    origin: process.env.BASE_URL,
    methods:['GET', 'POST', 'PUT', 'DELETE'],
    allowedHeaders:['Content-Type', 'Authorization']
}))

db();

app.get('/', (req, res)=>{
    res.send('Hello Prince Raj');

})

 app.listen(PORT,()=>{
    console.log(`server is running on port ${PORT}`);

 })

