
import jwt from 'jsonwebtoken'
import { or } from "@prisma/orm-postgres/orm-client";
import { db } from "../prisma/db.ts";


const prisma=db.orm.public

export const login_user=async(req,res)=>{
    console.log(req.body);
    const{name,password}=req.body;

    // find the user in the prisma


    const user=await prisma.User.where({name:name}).first();

    

    if(!user){
        // console.log("user not found");

        const created_user=await prisma.User.create({name:name,password:password});

        // console.log(created_user);

        return res.status(401).json({
            Flag:false,
            success:false,
            message:"user does not exits and created a new one"
        })
    }
    // console.log("the user is ", user);
    // console.log(user);


    // now generate the token

    const token=jwt.sign({id:user.id},"1234");

    res.cookie("token",token);

    // console.log("the token is ",token);

    return res.status(200).json({
        Flag:true,
        success:true,
        message:"user loggd in ",
        Data:{token:token}
    })


}


export const validate_token=async(req,res)=>{

        // console.log(req.headers);
        const authHeader=req.headers.authorization;


        if (!authHeader || !authHeader.startsWith("Bearer ")) {
          return res
            .status(401)
            .json({ success:false,message: "Access denied. No token provided." });
        }

        // 3. Extract just the token (removes "Bearer ")
        const token = authHeader.split(" ")[1];
        try{

            const decoded=jwt.verify(token,"1234");
            // this verify errror can be catched only in the try and catch block

            return res.status(200).json({
                Flag:true,
                success:true,
                message:"yes",
                data:decoded
            })

        }
        catch(err){
            console.log("the err is ",err);
            return res.status(401).json({
                Flag:true,
                success:false,
                message:"Token is not valid",
                data:err
            })
        }
        

}