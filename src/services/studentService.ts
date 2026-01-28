import { IStudent } from '../models/Student';
import StudentRepository from '../repositories/studentRepository';

class StudentService {
  private studentRepository: StudentRepository;

  constructor() {
    this.studentRepository = new StudentRepository();
  }

  async getAllStudents(): Promise<IStudent[]> {
    try {
      return await this.studentRepository.findAll();
    } catch (error) {
      throw new Error(`Error getting students: ${error}`);
    }
  }

  async createStudent(studentData: IStudent): Promise<IStudent> {
    try {
      return await this.studentRepository.create(studentData);
    } catch (error) {
      throw new Error(`Error creating student: ${error}`);
    }
  }

  async getStudentById(id: string): Promise<IStudent | null> {
    try {
      return await this.studentRepository.findById(id);
    } catch (error) {
      throw new Error(`Error getting student: ${error}`);
    }
  }

  async updateStudent(
    id: string,
    studentData: Partial<IStudent>
  ): Promise<IStudent | null> {
    try {
      return await this.studentRepository.updateById(id, studentData);
    } catch (error) {
      throw new Error(`Error updating student: ${error}`);
    }
  }

  async deleteStudent(id: string): Promise<IStudent | null> {
    try {
      return await this.studentRepository.deleteById(id);
    } catch (error) {
      throw new Error(`Error deleting student: ${error}`);
    }
  }

  async searchStudents(query: string): Promise<IStudent[]> {
    try {
      if (!query) {
        return await this.getAllStudents();
      }
      return await this.studentRepository.search(query);
    } catch (error) {
      throw new Error(`Error searching students: ${error}`);
    }
  }

  async filterByAge(minAge: number, maxAge: number): Promise<IStudent[]> {
    try {
      return await this.studentRepository.filterByAge(minAge, maxAge);
    } catch (error) {
      throw new Error(`Error filtering students by age: ${error}`);
    }
  }
}

export default StudentService;
