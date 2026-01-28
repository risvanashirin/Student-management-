"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const studentService_1 = __importDefault(require("../services/studentService"));
class StudentController {
    constructor() {
        // Get all students
        this.getAllStudents = async (req, res, next) => {
            try {
                const students = await this.studentService.getAllStudents();
                res.render('index', {
                    title: 'Student Management System',
                    students,
                    message: req.query.message || ''
                });
            }
            catch (error) {
                next(error);
            }
        };
        // Create a new student
        this.createStudent = async (req, res, next) => {
            try {
                const studentData = req.body;
                await this.studentService.createStudent(studentData);
                res.redirect('/?message=Student added successfully');
            }
            catch (error) {
                next(error);
            }
        };
        // Get a student by ID
        this.getStudentById = async (req, res, next) => {
            try {
                const id = req.params.id;
                const student = await this.studentService.getStudentById(id);
                if (!student) {
                    res.status(404).send('Student not found');
                    return;
                }
                res.json(student);
            }
            catch (error) {
                next(error);
            }
        };
        // Update a student
        this.updateStudent = async (req, res, next) => {
            try {
                const id = req.params.id;
                const studentData = req.body;
                await this.studentService.updateStudent(id, studentData);
                res.redirect('/?message=Student updated successfully');
            }
            catch (error) {
                next(error);
            }
        };
        // Delete a student
        this.deleteStudent = async (req, res, next) => {
            try {
                const id = req.params.id;
                await this.studentService.deleteStudent(id);
                res.redirect('/?message=Student deleted successfully');
            }
            catch (error) {
                next(error);
            }
        };
        // Search students
        this.searchStudents = async (req, res, next) => {
            try {
                const query = req.query.q;
                const filteredStudents = await this.studentService.searchStudents(query);
                res.json(filteredStudents);
            }
            catch (error) {
                next(error);
            }
        };
        // Filter students by age
        this.filterByAge = async (req, res, next) => {
            try {
                const minAge = parseInt(req.query.min) || 0;
                const maxAge = parseInt(req.query.max) || 100;
                const filteredStudents = await this.studentService.filterByAge(minAge, maxAge);
                res.json(filteredStudents);
            }
            catch (error) {
                next(error);
            }
        };
        this.studentService = new studentService_1.default();
    }
}
exports.default = StudentController;
