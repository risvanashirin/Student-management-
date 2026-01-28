import { Request, Response, NextFunction } from 'express';
import StudentService from '../services/studentService';
import { IStudent } from '../models/Student';

class StudentController {
  private studentService: StudentService;

  constructor() {
    this.studentService = new StudentService();
  }

 getAllStudents = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const students = await this.studentService.getAllStudents();
    res.set('Cache-Control', 'no-store, no-cache, must-revalidate, proxy-revalidate, private');
    res.set('Pragma', 'no-cache');
    res.set('Expires', '0');
    res.set('Surrogate-Control', 'no-store');

    res.render('index', { 
      title: 'Student Management System',
      students,
      message: req.query.message || null
    });
  } catch (error) {
    next(error);
  }
};

  createStudent = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const studentData = req.body as IStudent;
      await this.studentService.createStudent(studentData);
      res.redirect('/?message=Student%20added%20successfully');
    } catch (error) {
      next(error);
    }
  };

  updateStudent = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const id = req.params.id;
      const studentData = req.body as Partial<IStudent>;
      await this.studentService.updateStudent(id, studentData);
      res.redirect('/?message=Student%20updated%20successfully');
    } catch (error) {
      next(error);
    }
  };

  deleteStudent = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const id = req.params.id;
      await this.studentService.deleteStudent(id);
      res.redirect('/?message=Student%20deleted%20successfully');
    } catch (error) {
      next(error);
    }
  };

  getStudentById = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const id = req.params.id;
      const student = await this.studentService.getStudentById(id);
      
      if (!student) {
        res.status(404).send('Student not found');
        return;
      }
      
      res.json(student);
    } catch (error) {
      next(error);
    }
  };

  searchStudents = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const query = req.query.q as string;
      const filteredStudents = await this.studentService.searchStudents(query);
      res.json(filteredStudents);
    } catch (error) {
      next(error);
    }
  };

  filterByAge = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const minAge = parseInt(req.query.min as string) || 0;
      const maxAge = parseInt(req.query.max as string) || 100;
      const filteredStudents = await this.studentService.filterByAge(minAge, maxAge);
      res.json(filteredStudents);
    } catch (error) {
      next(error);
    }
  };
}

export default StudentController;