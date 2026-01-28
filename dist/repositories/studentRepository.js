"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const Student_1 = __importDefault(require("../models/Student"));
const mongoose_1 = __importDefault(require("mongoose"));
class StudentRepository {
    async findAll() {
        return await Student_1.default.find().sort({ createdAt: -1 });
    }
    async create(studentData) {
        const student = new Student_1.default(studentData);
        return await student.save();
    }
    async findById(id) {
        if (!mongoose_1.default.Types.ObjectId.isValid(id)) {
            throw new Error('Invalid student ID');
        }
        return await Student_1.default.findById(id);
    }
    async updateById(id, studentData) {
        if (!mongoose_1.default.Types.ObjectId.isValid(id)) {
            throw new Error('Invalid student ID');
        }
        return await Student_1.default.findByIdAndUpdate(id, studentData, {
            new: true,
            runValidators: true
        });
    }
    async deleteById(id) {
        if (!mongoose_1.default.Types.ObjectId.isValid(id)) {
            throw new Error('Invalid student ID');
        }
        return await Student_1.default.findByIdAndDelete(id);
    }
    async search(query) {
        return await Student_1.default.find({
            $or: [
                { name: { $regex: query, $options: 'i' } },
                { email: { $regex: query, $options: 'i' } },
                { course: { $regex: query, $options: 'i' } },
                { batch: { $regex: query, $options: 'i' } }
            ]
        });
    }
    async filterByAge(minAge, maxAge) {
        return await Student_1.default.find({
            age: { $gte: minAge, $lte: maxAge }
        });
    }
}
exports.default = StudentRepository;
