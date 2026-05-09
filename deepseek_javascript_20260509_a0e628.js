import mongoose from 'mongoose';

const tempEmailSchema = new mongoose.Schema({
  email: { type: String, required: true, unique: true },
  token: { type: String, required: true },
  password: { type: String, required: true },
  createdAt: { type: Date, default: Date.now, expires: 86400 } // 24 jam
});

export default mongoose.model('TempEmail', tempEmailSchema);