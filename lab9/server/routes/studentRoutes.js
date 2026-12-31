import { Router } from "express";
import {
  getStudents,
  getStudentById,
  addStudent,
  updateStudent,
  deleteStudent,
} from "../controllers/studentController.js";

const router = Router();

router.route("/").get(getStudents).post(addStudent);
router.route("/:id").get(getStudentById).put(updateStudent).delete(deleteStudent);

export default router;
