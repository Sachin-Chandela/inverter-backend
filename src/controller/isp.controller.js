
import { validate_token } from "./user.controller.js";

let saved_apn="";
let saved_current_sim="";
let saved_username="";
let saved_password="";


export const create_isp=async(req,res)=>{
    console.log(" In the create ISP method");

    // const type=req.headers.contenttype;
    // console.log(type);

    // console.log(req.body);


    const{apn,current_sim,username,password}=req.body;

    const message={"Flag":false,"Message":"fail","Data":null};


    let status_code = 303;

    if(!apn || !current_sim){
        status_code=400
        return res.status(status_code).json(message);
    }

    

    if(typeof apn !=='string' || typeof current_sim !=='string'){
        status_code=422;
        // console.log(typeof(apn));
        // console.log(typeof(current_sim));
        return res.status(status_code).json(message);
    }


    // here i am using the variable here but in actual save all this in the database and fetch from there

    saved_apn=apn;
    saved_current_sim=current_sim;
    saved_username=username
    saved_password=password;

    if(saved_apn!==apn || saved_current_sim!==current_sim || saved_username!==username || saved_password!==password){
        status_code=500;
        return res.status(status_code).send(message);
    }


    if(status_code==303){
        return res.status(status_code).json({
            Flag:true,
            Message:"success",
            Data:null
        })
    }

    // console.log(status_code);
}



export const get_isp=async(req,res)=>{

    // so i can call the validate_token that is in the user.controller.js or appy the logic here like check in the header that is it bearer or not

    // need to modifiy the validate token and any waise i am from the frontend always calling it.

    await validate_token;   // this is already is being called from the frontend so no need to call it here


    console.log("get_isp called");

    res.status(200).json({
        Flag:true,
        Message:"Success",
        Data:{
            apn:saved_apn,
            current_sim:saved_current_sim,
            username:saved_username,
            password:saved_password
        }
    })


   
}