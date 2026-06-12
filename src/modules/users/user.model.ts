import { Schema, model } from 'mongoose';
import { UserRole} from '../../types/user.ts';
import type { IUser } from '../../types/user.ts';


const UserSchema = new Schema<IUser>({
    fullName: { 
        type: String, required: true 
    },

    email: { 
        type: String, required: true, 
        unique: true, lowercase: true 
    },

    password: { 
        type: String, required: true 
    },

    role: { 
        type: String, enum: Object.values(UserRole), 
        default: UserRole.LEARNER 
    },

    refreshToken: {
        type: String,
        default: null
    },

    resetPasswordToken: {
        type: String,
        default: null
    },

    resetPasswordExpiresAt: {
        type: Date,
        default: null
    },
    isVerified: {
    type: Boolean,
    default: false
    },

    verificationToken: {
    type: String,
    default: null
    },

    verificationTokenExpiresAt: {
    type: Date,
    default: null
    }
},
    {
        timestamps: true
    }
)
export const User = model<IUser>('User', UserSchema);

