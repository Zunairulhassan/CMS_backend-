import express from 'express';
import { addTeacherCart, getTeacherCartInfo, updateTeacherCartInfo, deleteTeacherCartInfo, getTeachers } from '../controller/teacherCart.controller.js';
import auth from '../middleWere/auth.js';

const router = express.Router();

router.use(auth);

router.post("/", addTeacherCart);
router.get("/", getTeachers);
router.get("/:id", getTeacherCartInfo);
router.put("/:id", updateTeacherCartInfo);
router.delete("/:id", deleteTeacherCartInfo);

export default router;

