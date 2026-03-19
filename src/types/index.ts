import { Document, Types } from 'mongoose';

export interface IUser {
    name: string;
    email: string;
}

export interface IUserDocument extends IUser, Document {
    _id: Types.ObjectId;
}

export interface CacheResponse<T> {
    source: 'cache' | 'database';
    data: T;
}
