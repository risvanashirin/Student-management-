
import mongoose from 'mongoose';


// Connect to MongoDB

const MONGO_URI:string =process.env.MONGO_URI || 'mongodb://localhost:27017/student-management'
mongoose.connect(MONGO_URI)
.then(()=>console.log('connected to Mongodb'))
.catch(err=>console.error('failed to connect to Mongdb:',err))



