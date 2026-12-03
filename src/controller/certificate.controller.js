

export const create_certificate=async(req,res)=>{
    const filename=req.query.filename

    const text=req.body;

    console.log(filename);
    console.log(text);


    // check for the correct pem format and if not valid then the failure response

    return res.status(200).json({
        Flag:true,
        Message:"success",
        Data:null
    })

}