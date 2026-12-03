import { Router } from "express";
import { create_isp,get_isp } from "../controller/isp.controller.js";

import { create_remote_server,get_remote_server } from "../controller/remote.server.controller.js";
import { create_wifi } from "../controller/wifi.controller.js";

const router=Router();




router.post('/isp',create_isp);
router.get('/isp',get_isp);


router.post('/remote-server',create_remote_server);
router.get('/remote-server',get_remote_server);

router.post('/update',create_wifi);




export default router;