"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const studentRepository_1 = __importDefault(require("../repositories/studentRepository"));
class StudentService {
    constructor() {
        this.studentRepository = new studentRepository_1.default();
    }
    async getAllStudents() {
        try {
            return await this.studentRepository.findAll();
        }
        catch (error) {
            throw new Error(`Error getting students: ${error}`);
        }
    }
    async createStudent(studentData) {
        try {
            return await this.studentRepository.create(studentData);
        }
        catch (error) {
            throw new Error(`Error creating student: ${error}`);
        }
    }
    async getStudentById(id) {
        try {
            return await this.studentRepository.findById(id);
        }
        catch (error) {
            throw new Error(`Error getting student: ${error}`);
        }
    }
    async updateStudent(id, studentData) {
        try {
            return await this.studentRepository.updateById(id, studentData);
        }
        catch (error) {
            throw new Error(`Error updating student: ${error}`);
        }
    }
    async deleteStudent(id) {
        try {
            return await this.studentRepository.deleteById(id);
        }
        catch (error) {
            throw new Error(`Error deleting student: ${error}`);
        }
    }
    async searchStudents(query) {
        try {
            if (!query) {
                return await this.getAllStudents();
            }
            return await this.studentRepository.search(query);
        }
        catch (error) {
            throw new Error(`Error searching students: ${error}`);
        }
    }
    async filterByAge(minAge, maxAge) {
        try {
            return await this.studentRepository.filterByAge(minAge, maxAge);
        }
        catch (error) {
            throw new Error(`Error filtering students by age: ${error}`);
        }
    }
}
exports.default = StudentService;
