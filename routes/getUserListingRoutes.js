import {Router } from "express";
import auth from "../middleware/auth.js";
import { getUserListing } from "../controller/getUserListing.controller.js";

const router = Router();

router.post("/",auth,getUserListing)


export default router;