import { Router } from "express";
import { addExp, } from "../controllers/admin.controller.js";

const expRouter=Router();

expRouter.route('/addExp').post(addExp);

export default expRouter