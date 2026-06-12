
export const UserRole = {
    LEARNER: "learner",
    CREATOR: "creator",
    ADMIN: "admin"
} as const;


export type UserRoleType = typeof UserRole[keyof typeof UserRole];

export interface IUser {
    fullName: string;
    email: string;
    password: string;
    role: UserRoleType;
    refreshToken?: string | null;
    resetPasswordToken?: string | null;
    resetPasswordExpiresAt?: Date | null;
    isVerified?: boolean;
    verificationToken?: string | null;
    verificationTokenExpiresAt?: Date | null;
}