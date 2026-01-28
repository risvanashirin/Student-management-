
import Student, { IStudent } from '../models/Student';
import mongoose from 'mongoose';

class StudentRepository {
  async findAll(): Promise<IStudent[]> {
    return await Student.find().sort({ createdAt: -1 });
  }

  async create(studentData: IStudent): Promise<IStudent> {
    const student = new Student(studentData);
    return await student.save();
  }

  async findById(id: string): Promise<IStudent | null> {
    if (!mongoose.Types.ObjectId.isValid(id)) {
      throw new Error('Invalid student ID');
    }
    return await Student.findById(id);
  }

  async updateById(
    id: string,
    studentData: Partial<IStudent>
  ): Promise<IStudent | null> {
    if (!mongoose.Types.ObjectId.isValid(id)) {
      throw new Error('Invalid student ID');
    }
    return await Student.findByIdAndUpdate(id, studentData, {
      new: true,
      runValidators: true
    });
  }

  async deleteById(id: string): Promise<IStudent | null> {
    if (!mongoose.Types.ObjectId.isValid(id)) {
      throw new Error('Invalid student ID');
    }
    return await Student.findByIdAndDelete(id);
  }

  async search(query: string): Promise<IStudent[]> {
    return await Student.find({
      $or: [
        { name: { $regex: query, $options: 'i' } },
        { email: { $regex: query, $options: 'i' } },
        { course: { $regex: query, $options: 'i' } },
        { batch: { $regex: query, $options: 'i' } }
      ]
    });
  }

  async filterByAge(minAge: number, maxAge: number): Promise<IStudent[]> {
    return await Student.find({
      age: { $gte: minAge, $lte: maxAge }
    });
  }
}

export default StudentRepository;
