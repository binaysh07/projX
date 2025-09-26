import mongoose from 'mongoose';

// User schema for GitHub OAuth
const userSchema = new mongoose.Schema({
  githubId: { type: String, unique: true, required: true },
  username: { type: String },
  email: { type: String },
  avatar: { type: String },
  role: {
    type: String,
    enum: ['user', 'contributor', 'developer', 'admin', 'both'],
    default: 'user',
  },
  refreshToken: { type: String },
}, { timestamps: true });

const User = mongoose.model('User', userSchema);
export default User;
