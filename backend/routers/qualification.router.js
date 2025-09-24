import { Router } from "express";
import { addQ, updateProfile } from "../controllers/admin.controller.js";

const qRouter=Router();

qRouter.route('/addQ').post(addQ);

export default qRouter