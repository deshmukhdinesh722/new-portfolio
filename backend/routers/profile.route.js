import { Router } from "express";
import { updateProfile } from "../controllers/admin.controller.js";

const profileRouter=Router();

profileRouter.route('/updateProfile').put(updateProfile);

export default profileRouter