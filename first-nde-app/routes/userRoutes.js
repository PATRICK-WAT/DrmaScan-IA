import {addUser} from '../controller/user.controller.js';
import express from 'express';

const router = express.Router();
router.route("/register").post(addUser);
export default router;