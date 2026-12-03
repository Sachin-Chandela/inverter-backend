import { Router } from "express";

import { login_user,validate_token } from "../controller/user.controller.js";


import config_router from './config.route.js';

const router=Router();


router.use("/config", config_router);
router.use('/device/config', config_router);

router.post('/login',login_user)

router.get('/auth/status',validate_token);







export default router;

