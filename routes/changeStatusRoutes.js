import { Router } from "express"
import auth from "../middleware/auth.js";
import { changeStatusController } from "../controller/changeStatus.controller.js";


const router = Router();

router.post("/",auth, changeStatusController);

export default router;