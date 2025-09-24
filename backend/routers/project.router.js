import { Router } from "express";
import { addProject, updateProfile } from "../controllers/admin.controller.js";

const projectRouter=Router();

projectRouter.route('/addpro').post(addProject);

export default projectRouter