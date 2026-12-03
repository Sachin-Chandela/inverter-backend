import cookieParser from "cookie-parser";
import express, { Router } from "express"
import { create_certificate} from './controller/certificate.controller.js'

import routes from './route/index.js'


const app=express();


app.use(express.json());
app.use(cookieParser());
app.use(express.urlencoded({extended:true}));

app.use(express.text());

app.use('/api',routes);
app.post("/write.html", create_certificate);


export default app;

