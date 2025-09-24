import { Router } from "express";
import { addQ, updateProfile } from "../controllers/admin.controller.js";
import { displayContact, displayExp, displayProfile, displayProject, displayQ } from "../controllers/userContact.controller.js";

const displayProfileRouter=Router();

displayProfileRouter.route('/displayProfile').get(displayProfile);
displayProfileRouter.route('/displayContact').get(displayContact);
displayProfileRouter.route('/displayExp').get(displayExp);
displayProfileRouter.route('/displayProject').get(displayProject);
displayProfileRouter.route('/displayQ').get(displayQ);


export default displayProfileRouter