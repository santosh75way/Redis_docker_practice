import mongoose, { Schema } from 'mongoose';
import { IUserDocument } from '../types/index.js';

const UserSchema: Schema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
    },
    email: {
        type: String,
        required: true,
        unique: true,
    }
});

export default mongoose.model<IUserDocument>('User', UserSchema);
