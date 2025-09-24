import { Router } from "express";
import { addUserContact } from "../controllers/userContact.controller.js";
import { displayUserContact } from "../controllers/admin.controller.js";

const userContactRouter=Router();

userContactRouter.route('/addusercontact').post(addUserContact);
userContactRouter.route('/displayUserContact').get(displayUserContact);
//userContactRouter.route('/displayUserContact').get(displayUserContact);


export default userContactRouter;