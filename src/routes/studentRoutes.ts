    
import express from 'express'
import StudentController from '../controllers/studentController'

const router = express.Router();
const studentController = new StudentController();

router.get('/', studentController.getAllStudents);

router.post('/students', studentController.createStudent);

router.get('/students/:id', studentController.getStudentById);

router.put('/students/:id', studentController.updateStudent);

router.delete('/students/:id', studentController.deleteStudent);

router.get('/search', studentController.searchStudents);

export default router;
