"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = __importDefault(require("mongoose"));
// Connect to MongoDB
const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/student-management';
mongoose_1.default.connect(MONGO_URI)
    .then(() => console.log('connected to Mongodb'))
    .catch(err => console.error('failed to connect to Mongdb:', err));
