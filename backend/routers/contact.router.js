import { Router } from "express";
import { updateContact, updateProfile } from "../controllers/admin.controller.js";

const contactRouter=Router();

contactRouter.route('/updatecontact').put(updateContact);

export default contactRouter