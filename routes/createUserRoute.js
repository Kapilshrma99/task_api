import { Router } from "express"
import { createUser } from "../controller/createUser.controller.js";
import validate from "../middleware/valodate.models.js";
// import userSchema from "../models/user.schema.js";
import { userZodSchema } from "../validators/userzod.js";
const router = Router();

router.post("/", validate(userZodSchema),createUser);

export default router;