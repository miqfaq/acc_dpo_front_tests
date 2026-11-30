import { UUID } from "./commonTypes";

export interface UpdateUserData {
    uid: UUID;
    lastName: string;
    firstName: string;
    midName: string;
    area: string;
    department: string;
    position: string;
    target_role: string;
}

export interface UserInfo {
    status: string;
    message: string;
    data: UpdateUserData;
}

export interface UserAcc{
    direction: string;
    skill: string;
    target: string;
    self_rating: number;
}

interface skill{
    code: string;
    name: string;
}

export interface Accreditation {
    code: string;
    name: string;
    direction: string;
    target: number;
    importance: number;
    synonyms: Array<string>;
    is_active: boolean;
    skills: Array<skill>;
}