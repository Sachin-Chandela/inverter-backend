

let saved_wifi_ssid="";
let saved_wifi_password="";
let saved_device_username="";
let saved_device_password="";


export const create_wifi=async(req,res)=>{
    console.log("In the wifi");

    console.log(req.body);

    const {wifi_ssid,wifi_password,device_username,device_password}=req.body;

    const message={"Flag":false,"Message":"fail","Data":null};

    console.log("htr");

    if(!wifi_ssid || !wifi_password || !device_username || !device_password){
        return res.status(400).send(message);
    }

    // if the ssid or the password is invalid then then return 422 so how to check it???

    console.log("htr");


    saved_wifi_ssid=wifi_ssid;
    saved_wifi_password=wifi_password;
    saved_device_username=device_username;
    saved_device_password=device_password;

    if(saved_wifi_ssid!==wifi_ssid || saved_wifi_password!==wifi_password || saved_device_username!==device_username || saved_device_password !==device_password){
        console.log("not saved");
        return res.status(500).send(message);
    }

    console.log("wifi saved");

    return res.status(200).json({
      Flag:true,
      Message: "success",
      Data: {
        info: "Configuration updated successfully. Device restart required."
      },
    });
}