import {Router} from "express";
import { getDistance } from "../controller/getDistance.controller.js";
import auth from "../middleware/auth.js";

const router = Router();
router.post("/", auth, getDistance);

export default router;