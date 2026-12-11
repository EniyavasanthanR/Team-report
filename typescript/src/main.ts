import type { Student } from "./interfaces/Student";
import type { Course } from "./interfaces/Course";

import { Repository } from "./repositories/Repository";

// Create Student Repository
const studentRepository = new Repository<Student>();

// Create Course Repository
const courseRepository = new Repository<Course>();


console.log("\nCOURSE OPERATIONS");

// Add courses
courseRepository.add({
    id: 1,
    courseName: "Python",
    duration: 3,
    description: "Learn Python programming fundamentals"
});

courseRepository.add({
    id: 2,
    courseName: "TypeScript",
    duration: 2,
    description: "Learn TypeScript and opps"
});

courseRepository.add({
    id: 3,
    courseName: "Laravel",
    duration: 4
});

// Display all courses
console.log("\nAll Courses:");
console.log(courseRepository.getAll());

// Search for a course
console.log("\nSearch Course with ID 2:");
console.log(courseRepository.search(2));

// Update a course
console.log("\nUpdate Course with ID 2:");

courseRepository.update(2, {
    courseName: "Advanced TypeScript",
    duration: 3
});

// Display updated course
console.log(courseRepository.search(2));

// Delete a course
console.log("\nDelete Course with ID 3:");

courseRepository.delete(3);

// Display remaining courses
console.log("\nRemaining Courses:");
console.log(courseRepository.getAll());


console.log("\n STUDENT OPERATIONS ");

// Add students
studentRepository.add({
    id: 101,
    name: "Arun",
    age: 22,
    email: "arun@example.com",
    courseId: 1,
    phoneNumber: "9876543210"
});

studentRepository.add({
    id: 102,
    name: "Bala",
    age: 21,
    email: "bala@example.com",
    courseId: 2
});

studentRepository.add({
    id: 103,
    name: "Kumar",
    age: 23,
    email: "kumar@example.com",
    courseId: 1,
    phoneNumber: "9876501234"
});

// Display all students
console.log("\nAll Students:");
console.log(studentRepository.getAll());

// Search for a student
console.log("\nSearch Student with ID 102:");
console.log(studentRepository.search(102));

// Update a student
console.log("\nUpdate Student with ID 102:");

studentRepository.update(102, {
    name: "Bala Kumar",
    age: 22
});

// Display updated student
console.log(studentRepository.search(102));

// Delete a student
console.log("\nDelete Student with ID 103:");

studentRepository.delete(103);

// Display remaining students
console.log("\nRemaining Students:");
console.log(studentRepository.getAll());

console.log("\n Test Invalid Operations ");

// Search for a non-existing student
console.log("\nSearch Student with ID 999:");

console.log(studentRepository.search(999));

// Update a non-existing student
console.log("\nUpdate Student with ID 999:");

studentRepository.update(999, {
    name: "Unknown"
});

// Delete a non-existing student
console.log("\nDelete Student with ID 999:");

studentRepository.delete(999);