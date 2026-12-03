


// here i am using the variable here but in actual save all this in the database and fetch from there

let saved_server_url="";
let saved_server_port="";
let saved_solution_type="";
let saved_client_id="";
let saved_username="";
let saved_password="";





export const create_remote_server=async (req,res)=>{


    console.log("in the create rempte server ");

    const { server_url, server_port, solution_type, client_id, username,password}=req.body;




    const message = { Flag: false, Message: "fail", Data: null };


    if(!server_url || !server_port || !solution_type || !client_id || !username || !password){
        return res.status(403).send(message)
    }


    if(typeof server_url!=='string' || typeof server_port!=='string' || typeof solution_type!=='string' || typeof client_id!=='string' || typeof username!=='string' || typeof password!=='string'){
        return res.status(422).send(message);
    }

    saved_client_id=client_id;
    saved_server_url=server_url;
    saved_server_port=server_port;
    saved_password=password;
    saved_solution_type=solution_type;
    saved_username=username;
    saved_password=password

    if(saved_client_id!==client_id || saved_server_url!==server_url || saved_server_port!==server_port || saved_password!==password || saved_solution_type!==solution_type || saved_username!==username || saved_password!==password){
        return res.status(500).send(message);
    }


    console.log("saved successfully");
    return res.status(303).json({
        Flag:true,
        Message:"success",
        Data:null
    })
}


export const get_remote_server=async(req,res)=>{

    console.log("in the get remote server");


    return res.status(200).json({
        Flag:true,
        Message:"success",
        Data:{
            server_url:saved_server_url,
            server_port:saved_server_port,
            solution_type:saved_solution_type,
            client_id:saved_client_id,
            username:saved_username,
            password:saved_password
        }
    })
}