export interface Student {
    readonly id: number;
    name: string;
    age: number;
    email: string;
    courseId: number;
    phoneNumber?: string;
}