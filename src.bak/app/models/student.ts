
export interface Course {
  id: number;
  course_name: string;
  description: string;
}

export interface Student {
  id: number;
  name: string;
  age: number;
  email: string;
  phone_number: string | null;
  course_id: number;
  course: Course;
}

export interface StudentInput {
  name: string;
  age: number;
  email: string;
  phone_number: string;
  course_id: number;
}
